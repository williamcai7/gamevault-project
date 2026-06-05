import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { getDatabase, ref, push } from "firebase/database";

function DiscussionModal({ show, onHide, gameId }) {
  const [newDiscussion, setNewDiscussion] = useState({
    author: "",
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

    if (
      !newDiscussion.author.trim() ||
      !newDiscussion.title.trim() ||
      !newDiscussion.content.trim()
    ) {
      return;
    }

    const discussion = {
      author: newDiscussion.author,
      title: newDiscussion.title,
      content: newDiscussion.content,
      date: new Date().toLocaleDateString(),
      replies: 0,
    };

    const db = getDatabase();
    const discussionsRef = ref(db, `games/${gameId}/discussions`);

    try {
      await push(discussionsRef, discussion);

      setNewDiscussion({
        author: "",
        title: "",
        content: "",
      });

      onHide();
    } catch (err) {
      console.error("Failed to create discussion:", err);
    }
  }

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Create Discussion</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <form onSubmit={handleSubmit}>
          <label htmlFor="discussion-author">Username</label>

          <input
            id="discussion-author"
            name="author"
            type="text"
            className="form-control mb-3"
            placeholder="Username"
            value={newDiscussion.author}
            onChange={handleInputChange}
          />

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
