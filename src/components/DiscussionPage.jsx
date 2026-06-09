import { useParams, useNavigate, Link } from "react-router";
import { useEffect, useState } from "react";
import { getDatabase, ref, onValue, push } from "firebase/database";
import { getAuth } from "firebase/auth";

function DiscussionPage() {
  const { gameId, discussionId } = useParams();
  const navigate = useNavigate();
  const currentUser = getAuth().currentUser;

  const [discussion, setDiscussion] = useState(null);
  const [replies, setReplies] = useState([]);
  const [newReply, setNewReply] = useState({ text: "" });

  function handleInputChange(event) {
    const fieldName = event.target.name;
    const fieldValue = event.target.value;

    setNewReply((prev) => ({
      ...prev,
      [fieldName]: fieldValue,
    }));
  }

  useEffect(() => {
    const db = getDatabase();

    const discussionRef = ref(
      db,
      `games/${gameId}/discussions/${discussionId}`
    );

    const unregisterFunction = onValue(discussionRef, (snapshot) => {
      const discussionData = snapshot.val();

      setDiscussion(discussionData);

      if (discussionData) {
        const repliesObject = discussionData.replies || {};

        const replyKeys = Object.keys(repliesObject);

        const repliesArray = replyKeys.map((key) => {
          const singleReplyCopy = { ...repliesObject[key] }; // copy reply at key
          singleReplyCopy.key = key; // save the key
          return singleReplyCopy;
        });

        setReplies(repliesArray);
      }
    });

    function cleanup() {
      unregisterFunction();
    }

    return cleanup;
  }, [gameId, discussionId]);

  async function handleReplySubmit(e) {
    e.preventDefault();

    const auth = getAuth();
    const currentUser = auth.currentUser;

    if (!currentUser) {
      alert("Please sign in to reply to this discussion.");
      navigate("/signin");
      return;
    }

    if (!newReply.text.trim()) {
      return;
    }

    const db = getDatabase();

    const repliesRef = ref(
      db,
      `games/${gameId}/discussions/${discussionId}/replies`
    );

    try {
      await push(repliesRef, {
        author: currentUser.displayName,
        userId: currentUser.uid,
        text: newReply.text,
        createdAt: Date.now(),
      });

      setNewReply({
        text: "",
      });
    } catch (err) {
      console.error("Failed to save reply:", err);
    }
  }

  if (!discussion) {
    return <p>Loading discussion...</p>;
  }

  const replyList = replies.map((reply) => (
    <div key={reply.key} className="card mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between">
          <strong>{reply.author}</strong>

          <small className="text-muted">
            {new Date(reply.createdAt).toLocaleString()}
          </small>
        </div>

        <p className="mb-0">{reply.text}</p>
      </div>
    </div>
  ));

  return (
    <main className="container">
      <h1 className="mt-5">{discussion.title}</h1>

      <p>
        Posted by <strong>{discussion.author}</strong>
      </p>

      <p>{discussion.content}</p>

      <hr />

      {!currentUser && (
        <div className="alert alert-warning">
          Please <Link to="/signin">sign in</Link> in to reply to this discussion.
        </div>
      )}

      <form onSubmit={handleReplySubmit}>
        <h2>Add Reply</h2>

        <label htmlFor="reply-text" className="visually-hidden">
          Write a reply
        </label>
        <textarea
          id="reply-text"
          className="form-control mb-3"
          name="text"
          rows="4"
          placeholder="Write your reply..."
          value={newReply.text}
          onChange={handleInputChange}
          disabled={!currentUser}
        />

        <button
          type="submit"
          className="btn btn-primary"
          disabled={!currentUser}
        >
          Submit Reply
        </button>
      </form>

      <hr />

      <h2>Replies</h2>

      {replyList}
    </main>
  );
}

export default DiscussionPage;
