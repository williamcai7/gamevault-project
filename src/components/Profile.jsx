import React, { useState } from "react";

// hardcoded for now
const PLAYED_GAMES = [
  {
    id: 2,
    title: "Elden Ring",
    genre: "RPG · Souls-Like",
    rating: 4.8,
    reviewCount: 876,
    price: "$59.99",
    img: "https://upload.wikimedia.org/wikipedia/en/b/b9/Elden_Ring_Box_art.jpg",
  },
  {
    id: 4,
    title: "Hollow Knight",
    genre: "Metroidvania · Difficult",
    rating: 4.7,
    reviewCount: 2100,
    price: "$15.99",
    img: "https://upload.wikimedia.org/wikipedia/en/d/de/Hollow_Knight_2026_cover_art.jpg",
  },
];

function ProfilePage(props) {
  const [commentText, setCommentText] = useState("");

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
    if (commentText.trim() === "") {
      return;
    }
    const newComment = {
      author: "You",
      timestamp: new Date().toLocaleString(),
      text: commentText,
    };

    setComments([newComment, ...comments]);

    setCommentText("");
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
        <div className="games-played-header">
          <h2 className="">Games You've Played</h2>
          <button className="btn btn-primary add-game-btn">Add Game</button>
        </div>

        <div className="games-grid">
          {PLAYED_GAMES.map((game) => (
            <a className="game-tile" href={`/games/${game.id}`} key={game.id}>
              <div className="game-tile-img">
                <img src={game.img} alt={game.title} />
              </div>

              <div className="game-tile-body">
                <div className="game-tile-title">{game.title}</div>

                <div className="game-tile-genre">{game.genre}</div>

                <div className="game-tile-rating">
                  <i className="fa-solid fa-star"></i> {game.rating} (
                  {game.reviewCount})
                </div>
              </div>

              <div className="game-tile-price">{game.price}</div>
            </a>
          ))}
        </div>
        <div className="game-cards"></div>
      </section>

      <section className="comment-thread">
        <div className="comment-header">
          <h2>Comments</h2>

          <div className="add-comment">
            <input
              placeholder="Add a comment"
              value={commentText}
              onChange={handleInput}
            />
            <button className="post-btn" onClick={handlePostComment}>
              Post comment
            </button>
          </div>
        </div>

        <div className="comment-list">{commentElements}</div>
      </section>
    </main>
  );
}

export default ProfilePage;
