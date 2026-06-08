import { getAuth, signOut } from "firebase/auth";
import {
  getDatabase,
  onValue,
  push,
  ref,
  remove,
  update,
} from "firebase/database";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import GameTile from "./GameTile";

function ProfilePage(props) {
  const currentUser = props.currentUser;
  const games = props.games;
  const auth = getAuth();
  const navigate = useNavigate();
  const { uid } = useParams();
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);
  const [profileUser, setProfileUser] = useState(null); // the profile being viewed, not currentuser
  const [playedGameIds, setPlayedGameIds] = useState([]);
  const [selectedGame, setSelectedGame] = useState("");
  const isOwnProfile = currentUser && currentUser.uid === uid;

  // Load profile info from database
  useEffect(() => {
    const db = getDatabase();
    const userRef = ref(db, `users/${uid}`);

    // returns a function that will "unregister" (turn off) the listener
    const unregisterUser = onValue(userRef, (snapshot) => {
      setProfileUser(snapshot.val());
    });

    function cleanup() {
      unregisterUser();
    }
    return cleanup;
  }, [uid]);

  useEffect(() => {
    const db = getDatabase();
    const playedGamesRef = ref(db, `users/${uid}/games`);

    const unregisterPlayedGames = onValue(playedGamesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const gameIds = Object.keys(data);
        setPlayedGameIds(gameIds);
      } else {
        setPlayedGameIds([]);
      }
    });

    function cleanup() {
      unregisterPlayedGames();
    }
    return cleanup;
  }, [uid]);

  useEffect(() => {
    const db = getDatabase();
    const commentsRef = ref(db, `comments/${uid}`);

    const unregisterComments = onValue(commentsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const keys = Object.keys(data);
        const commentList = keys.map((key) => {
          return { ...data[key], key };
        });
        setComments(commentList.reverse());
      } else {
        setComments([]);
      }
    });

    function cleanup() {
      unregisterComments();
    }
    return cleanup;
  }, [uid]);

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
      author: currentUser ? currentUser.displayName : "Anonymous",
      timestamp: new Date().toLocaleDateString(),
      text: commentText,
    });

    setCommentText("");
  }

  async function handleAddGame() {
    if (!isOwnProfile || !selectedGame) {
      return;
    }

    const db = getDatabase();
    const userGameRef = ref(db, `users/${uid}/games/${selectedGame}`);

    try {
      await update(userGameRef, {
        createdAt: Date.now(),
      });
      setSelectedGame("");
    } catch (err) {
      console.error("Failed to add game:", err);
    }
  }

  async function handleRemoveGame(gameId) {
    if (!isOwnProfile) {
      return;
    }

    const db = getDatabase();
    const userGameRef = ref(db, `users/${uid}/games/${gameId}`);

    try {
      await remove(userGameRef);
    } catch (err) {
      console.error("Failed to remove game:", err);
    }
  }

  function handleSelectGame(event) {
    setSelectedGame(event.target.value);
  }

  function handleSignOut() {
    signOut(auth).catch((err) => console.log(err));
    navigate("/");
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

  const playedGames = games.filter((game) => {
    return playedGameIds.includes(String(game.id));
  });

  const availableGames = games.filter((game) => {
    return !playedGameIds.includes(String(game.id));
  });

  const availableGameOptions = availableGames.map((game) => {
    return (
      <option value={game.id} key={game.id}>
        {game.name}
      </option>
    );
  });

  const gameElements = playedGames.map((game) => {
    const gameCard = {
      id: game.id,
      title: game.name,
      genre: game.genres.map((g) => g.name).join(" · "),
      rating: game.rating,
      reviewCount: game.reviews_count,
      img: game.background_image,
      price: game.price,
    };

    return (
      <div className="profile-games" key={game.id}>
        <GameTile game={gameCard}></GameTile>
        <button
          className="btn btn-outline-danger remove-btn"
          type="button"
          onClick={() => handleRemoveGame(game.id)}
        >
          Remove
        </button>
      </div>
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
          <p className="header-number">{playedGames.length}</p>
          <p>Games</p>
        </div>
        {/* <div className="col">
          <p className="header-number">4</p>
          <p>Reviews</p>
        </div> */}
        <div className="col">
          <p className="header-number">{comments.length}</p>
          <p>Comments</p>
        </div>
      </div>
      <section className="games-played">
        <div className="games-played-header">
          <h2>Games You've Played</h2>
        </div>
        <div className="add-game">
          <select
            className="form-select"
            value={selectedGame}
            onChange={handleSelectGame}
          >
            <option value="">Select a game</option>
            {availableGameOptions}
          </select>
          <button
            className="btn btn-primary add-btn"
            type="button"
            onClick={handleAddGame}
          >
            Add Game
          </button>
        </div>
        <div className="games-grid">{gameElements}</div>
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
            <button
              className="post-btn"
              type="button"
              onClick={handlePostComment}
            >
              Post comment
            </button>
          </div>
        </div>
        {/* TEMP because it is right next to post comment */}
        <button
          className="btn btn-danger mb-4"
          type="button"
          onClick={handleSignOut}
        >
          Sign Out
        </button>

        <div className="comment-list">{commentElements}</div>
      </section>
    </main>
  );
}

export default ProfilePage;
