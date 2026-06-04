import React, { useState } from "react";
import { getAuth, signOut } from 'firebase/auth';
import { useNavigate } from "react-router";

function ProfilePage(props) {
  const PLAYED_GAMES = props.games.slice(0,2)
  const [commentText, setCommentText] = useState("");
  const auth = getAuth();
  const navigate = useNavigate();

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

  function handleSignOut() {
    signOut(auth).catch(err => console.log(err));
    navigate('/');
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
                <img src={game.background_image} alt={game.name} />
              </div>

              <div className="game-tile-body">
                <div className="game-tile-title">{game.name}</div>

                <div className="game-tile-genre">{game.genres.map((g) => g.name).join(" · ")}</div>

                <div className="game-tile-rating">
                  <i className="fa-solid fa-star"></i> {game.rating} (
                  {game.reviews_count})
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
        {/* TEMP because it is right next to post comment */}
        <button className='btn btn-danger mb-4' onClick={handleSignOut}>Sign Out</button>

        <div className="comment-list">{commentElements}</div>
      </section>
    </main>
  );
}

export default ProfilePage;
