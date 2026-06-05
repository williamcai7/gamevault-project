import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { getDatabase, ref, onValue, push } from "firebase/database";

function DiscussionPage() {
  const { gameId, discussionId } = useParams();

  const [discussion, setDiscussion] = useState(null);
  const [replies, setReplies] = useState([]);
  const [newReply, setNewReply] = useState({ author: "", text: "" });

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

    if (!newReply.author.trim() || !newReply.text.trim()) {
      return;
    }

    const db = getDatabase();

    const repliesRef = ref(
      db,
      `games/${gameId}/discussions/${discussionId}/replies`
    );

    try {
      await push(repliesRef, {
        author: newReply.author,
        text: newReply.text,
      });

      setNewReply({
        author: "",
        text: "",
      });
    } catch (err) {
      console.error("Failed to save reply:", err);
    }
  }

  if (!discussion) {
    return <p>discussion not found.</p>;
  }

  const replyList = replies.map((reply) => (
    <div key={reply.key} className="card mb-3">
      <div className="card-body">
        <strong>{reply.author}</strong>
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

      <h2>Replies</h2>

      {replyList}

      <hr />

      <form onSubmit={handleReplySubmit}>
        <h3>Add Reply</h3>
        <label htmlFor="reply-author">Username</label>
        <input
          id="reply-author"
          type="text"
          name="author"
          className="form-control mb-3"
          placeholder="Username"
          value={newReply.author}
          onChange={handleInputChange}
        />

        <label htmlFor="reply-text">Reply</label>
        <textarea
          id="reply-text"
          className="form-control mb-3"
          name="text"
          rows="4"
          placeholder="Write your reply..."
          value={newReply.text}
          onChange={handleInputChange}
        />

        <button type="submit" className="btn btn-primary">
          Submit Reply
        </button>
      </form>
    </main>
  );
}

export default DiscussionPage;
