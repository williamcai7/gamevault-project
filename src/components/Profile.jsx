import React, { useState } from "react";

function ProfilePage(props) {

  const [commentText, setCommentText] = useState('')

  const [comments, setComments] = useState([
    {
      author: "Kojima",
      timestamp: "May 20, 2026",
      text: "Hi Sponge Bob",
    },
  ]);

  function handleInput(event) {
    setCommentText(event.target.value);
  }

  function handlePostComment() {
    const newComment = {
      author: 'You',
      timestamp: new Date().toLocaleString(),
      text: commentText
    }

    setComments([...comments, newComment]);

    setCommentText('')
  }

  const commentElements = comments.map((comment) => {
    return (
      <div className="comment" key={comment.timestamp}>
        <div className="comment-info">
          <span className="author">{comment.author}</span>
          <span className="timestamp">{comment.timestamp}</span>
        </div>
        <div className="comment-text">{comment.text}</div>
      </div>
    );
  });

  return (
    <main className="profile-page container">
      <header className="profile-header">
        <h1>John Doe</h1>
        <p className="text-muted">Joined April 2026</p>
      </header>
      <div className="row">
        <div className="col">
          <p className="header-number">8</p>
          <p>Games</p>
        </div>
        <div className="col">
          <p className="header-number">4</p>
          <p>Reviews</p>
        </div>
        <div className="col">
          <p className="header-number">5</p>
          <p>Comments</p>
        </div>

        <div className="col">
          <a className="btn btn-dark btn-sm mb-3" href="./register.html">
            Register
          </a>
          <a className="btn btn-dark btn-sm mb-3" href="./login.html">
            Login
          </a>
        </div>
      </div>
      <section className="games-played">
        <h2 className="">Games You've Played</h2>

        <div className="game-cards"></div>
      </section>

      <section className="comment-thread">
        <div className="comment-header">
          <h2>Comments</h2>

          <div className="add-comment">
            <input placeholder="Add a comment" 
            value={commentText}
            onChange ={handleInput}/>
            <button className="post-btn" onClick={handlePostComment}>Post comment</button>
          </div>
        </div>

        <div className="comment-list">{commentElements}</div>
      </section>
    </main>
  );
}

export default ProfilePage;
