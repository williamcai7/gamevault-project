import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { getDatabase, ref, push } from "firebase/database";
import { getAuth } from "firebase/auth";

function DiscussionModal({ show, onHide, gameId }) {
  const [newDiscussion, setNewDiscussion] = useState({
    title: "",
    content: "",
  });

  function handleInputChange(event) {
    const fieldName = event.target.name;
    const fieldValue = event.target.value;

    setNewDiscussion((prev) => ({
      ...prev,
      [fieldName]: fieldValue,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const auth = getAuth();
    const currentUser = auth.currentUser;

    if (
      !currentUser ||
      !newDiscussion.title.trim() ||
      !newDiscussion.content.trim()
    ) {
      return;
    }

    const discussion = {
      author: currentUser.displayName,
      userId: currentUser.uid,
      title: newDiscussion.title,
      content: newDiscussion.content,
      date: new Date().toLocaleDateString(),
      replies: {},
    };

    const db = getDatabase();
    const discussionsRef = ref(db, `games/${gameId}/discussions`);

    try {
      await push(discussionsRef, discussion);

      setNewDiscussion({
        title: "",
        content: "",
      });

      onHide();
    } catch (err) {
      console.error("Failed to create discussion:", err);
    }
  }

  return (
    <Modal show={show} onHide={onHide} aria-labelledby="create-discussion-modal-title">
      <Modal.Header closeButton>
        <div id="create-discussion-modal-title">Create Discussion</div>
      </Modal.Header>

      <Modal.Body>
        <form onSubmit={handleSubmit}>
          <label htmlFor="discussion-title">Discussion Title</label>

          <input
            id="discussion-title"
            name="title"
            type="text"
            className="form-control mb-3"
            placeholder="Discussion title"
            value={newDiscussion.title}
            onChange={handleInputChange}
          />

          <label htmlFor="discussion-content">Discussion Content</label>

          <textarea
            id="discussion-content"
            name="content"
            className="form-control mb-3"
            rows="4"
            placeholder="What do you want to discuss?"
            value={newDiscussion.content}
            onChange={handleInputChange}
          />

          <Button variant="primary" type="submit">
            Create Discussion
          </Button>
        </form>
      </Modal.Body>
    </Modal>
  );
}

export default DiscussionModal;
