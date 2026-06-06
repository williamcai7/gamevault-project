import React, { useState, useEffect } from "react";
import { getAuth, signOut } from 'firebase/auth';
import { useNavigate, useParams } from "react-router";
import { getDatabase, ref, onValue, push } from 'firebase/database';

function ProfilePage(props) {
  const PLAYED_GAMES = props.games.slice(0,2)
  const [commentText, setCommentText] = useState("");
  const auth = getAuth();
  const navigate = useNavigate();
  const { uid } = useParams();
  const [comments, setComments] = useState([]);
  const [profileUser, setProfileUser] = useState(null); // the profile being viewed, not currentuser
  
  // Load profile info from database
  useEffect(() => {
    const db = getDatabase();
    const userRef = ref(db, `users/${uid}`);

    // returns a function that will "unregister" (turn off) the listener
    const unregisterUser = onValue(userRef, (snapshot) => {
      setProfileUser(snapshot.val());
    })

    function cleanup() {
      unregisterUser();
    }
    return cleanup;
  }, [uid])

  useEffect(() => {
    const db = getDatabase();
    const commentsRef = ref(db, `comments/${uid}`);

    const unregisterComments = onValue(commentsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
         const keys = Object.keys(data);
        const comments = keys.map((key) => ({...data[key], key}));
        setComments(comments.reverse());
      } else {
        setComments([]);
      }
    })

    function cleanup() {
        unregisterComments();
    }
    return cleanup;
  }, [uid])

  function handleInput(event) {
    setCommentText(event.target.value);
  }

  function handlePostComment() {
    if (commentText.trim() === "") {
      return;
    }
    const db = getDatabase();
    const commentsRef = ref(db, `comments/${uid}`);

    push(commentsRef, {
      author: props.currentUser ? props.currentUser.displayName : 'Anonymous',
      timestamp: new Date().toLocaleDateString(),
      text: commentText,
    })

    setCommentText("");
  }

  function handleSignOut() {
    signOut(auth).catch(err => console.log(err));
    navigate('/');
  }

  const commentElements = comments.map((comment) => {
    return (
      <div className="comment" key={comment.key}>
        <div className="comment-info">
          <span className="author">{comment.author}</span>
          <span className="timestamp">{comment.timestamp}</span>
        </div>
        <div className="comment-text">{comment.text}</div>
      </div>
    );
  });

  const gameElements = PLAYED_GAMES.map((game) => {
    const genreText = game.genres.map((g) => g.name).join(" · ")
    return (
      <a className="game-tile" href={`/games/${game.id}`} key={game.id}>
        <div className="game-tile-img">
          <img src={game.background_image} alt={game.name} />
        </div>

        <div className="game-tile-body">
          <div className="game-tile-title">{game.name}</div>

          <div className="game-tile-genre">{genreText}</div>

          <div className="game-tile-rating">
            <i className="fa-solid fa-star"></i> {game.rating} (
            {game.reviews_count})
          </div>
        </div>

        <div className="game-tile-price">{game.price}</div>
      </a>
    );
  });
        
  return (
    <main className="profile-page container">
      <header className="profile-header">
        <h1>{profileUser && profileUser.displayName}</h1>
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
          {gameElements}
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
