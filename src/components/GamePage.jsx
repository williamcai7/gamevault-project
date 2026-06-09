import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import ReactPlayer from "react-player";
import DiscussionModal from "../components/DiscussionModal";
import { getDatabase, ref, onValue, push } from "firebase/database";
import { getAuth } from "firebase/auth";

const platformIcons = {
  pc: "fa-windows",
  xbox: "fa-xbox",
  playstation: "fa-playstation",
  steam: "fa-steam",
  nintendo: "fa-solid fa-gamepad",
};

// Helper function for propagating number of stars based on rating
function addStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5; // eg. 4.88 = 4.5 stars

  let stars = [];
  // full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <i key={`full-${i}`} className="fa-solid fa-star" aria-hidden="true" />
    );
  }

  // half star
  if (hasHalfStar) {
    stars.push(
      <i
        key="half"
        className="fa-solid fa-star-half-stroke"
        aria-hidden="true"
      />
    );
  }

  return stars;
}

// Game page component
function GamePage({ games }) {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const currentUser = getAuth().currentUser;

  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ text: "" });

  const [discussions, setDiscussions] = useState([]);
  const [showDiscussionModal, setShowDiscussionModal] = useState(false);

  useEffect(() => {
    const db = getDatabase();

    const gameRef = ref(db, `games/${gameId}`);
    // getting the game data
    const unregisterFunction = onValue(gameRef, (snapshot) => {
      const gameData = snapshot.val();

      setGame(gameData);
      if (gameData) {
        // getting reviews
        const reviewsObject = gameData.reviews || {};

        const reviewKeys = Object.keys(reviewsObject);

        const reviewsArray = reviewKeys
          .map((key) => {
            const singleReviewCopy = { ...reviewsObject[key] }; // copy review at key
            singleReviewCopy.key = key; // save the key
            return singleReviewCopy;
          })
          .reverse()
          .slice(0, 6); // display recent 6 reviews

        setReviews(reviewsArray);

        // getting discussions
        const discussionsObject = gameData.discussions || {};

        const discussionKeys = Object.keys(discussionsObject);

        const discussionsArray = discussionKeys
          .map((key) => {
            const singleDiscussionCopy = { ...discussionsObject[key] }; // copy discussion at key
            singleDiscussionCopy.key = key; // save the key
            return singleDiscussionCopy;
          })
          .reverse();

        setDiscussions(discussionsArray);
      }

      setLoading(false);
    });
    // clean up
    function cleanup() {
      unregisterFunction(); //call the unregister function
    }

    return cleanup;
  }, [gameId]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!game) {
    return <p>Game not found.</p>;
  }

  // in cases where we don't have icons for it like Apple Macintosh we filter it out
  const platforms = game.parent_platforms
    .map(({ platform }) => platform)
    .filter((platform) => platformIcons[platform.slug]);

  // genres
  const genreName = game.genres?.map((genre) => genre.name).join(" • ");

  const genreList = game.genres?.map((genre) => genre.name).join(", ");

  // aria label on platform icons
  const platformNames = platforms.map((platform) => platform.name).join(", ");

  // Plaftform icons
  const platformIconsList = platforms.map((platform) => {
    const icon = platformIcons[platform.slug];

    if (platform.slug === "nintendo") {
      return <i key={platform.id} className={icon} aria-hidden="true" />;
    }

    return (
      <i key={platform.id} className={`fa-brands ${icon}`} aria-hidden="true" />
    );
  });

  // listing out all of the reviews to display
  const reviewList = reviews.map((review) => (
    <div key={review.key} className="review">
      <p>
        <strong>{review.user}</strong>
      </p>

      <p>{review.text}</p>
    </div>
  ));

  function handleReviewInputChange(event) {
    const fieldName = event.target.name;
    const fieldValue = event.target.value;

    setNewReview((prev) => ({
      ...prev,
      [fieldName]: fieldValue,
    }));
  }

  // discussion board
  const discussionList = discussions.map((post) => (
    <Link
      key={post.key}
      to={`/games/${gameId}/discussion/${post.key}`}
      className="text-decoration-none text-dark"
    >
      <div className="card mb-3">
        <div className="card-body">
          <div className="d-flex justify-content-between">
            <strong>{post.title}</strong>

            <small className="text-muted">{post.date}</small>
          </div>

          <small className="text-muted">
            {Object.keys(post.replies || {}).length} replies
          </small>
        </div>
      </div>
    </Link>
  ));

  // review submission
  async function handleReviewSubmit(e) {
    e.preventDefault();

    const auth = getAuth();
    const currentUser = auth.currentUser;

    if (!currentUser) {
      navigate("/signin");
      return;
    }

    if (!newReview.text.trim()) {
      return;
    }

    const review = {
      user: currentUser.displayName,
      userId: currentUser.uid,
      text: newReview.text,
      createdAt: Date.now(),
    };

    const db = getDatabase();
    const reviewsRef = ref(db, `games/${gameId}/reviews`);

    try {
      await push(reviewsRef, review);

      setNewReview({
        text: "",
      });
    } catch (err) {
      console.error("Failed to save review:", err);
    }
  }

  function handleDiscussionModalOpen() {
    const currentUser = getAuth().currentUser;

    setShowDiscussionModal(true);
  }

  function handleDiscussionModalClose() {
    setShowDiscussionModal(false);
  }

  return (
    <main className="game-page container-fluid">
      {/* Trailer + Hero */}
      <section className="hero row g-4" aria-label={`${game.name} trailer`}>
        <div className="trailer-box">
          <ReactPlayer
            src={game.trailer}
            controls={true}
            width="100%"
            height="100%"
          />
        </div>

        <div className="game-info">
          <img
            src={game.background_image}
            alt={`${game.name} cover art`}
            className="game-cover"
          />

          <h1 className="mt-3">{game.name}</h1>

          <p className="genres mt-3">
            {genreName} {/*eg: Action. Adventure. Fighting. */}
          </p>

          <div
            className="rating mt-3"
            role="img"
            aria-label={`Rating ${game.rating} out of 5`}
          >
            {addStars(game.rating)}
            <span>
              {game.rating} ({game.reviews_count} reviews)
            </span>
          </div>

          <div
            className="platforms mt-3"
            role="img"
            aria-label={`Available on ${platformNames}`}
          >
            {platformIconsList}
          </div>

          <div className="d-grid">
            <h2 className="mt-3">${game.price}</h2>
          </div>
        </div>
      </section>

      <hr />
      {/* Summary */}
      <section className="summary">
        <h2>Summary</h2>

        <p>{game.summary}</p>
      </section>

      <hr />

      {/* Details */}
      <section className="details">
        <h2>Details</h2>

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <strong>Genre:</strong> {genreList}
          </div>

          <div className="col-12 col-md-6">
            <strong>Release:</strong> {game.released || "To be released"}
          </div>

          <div className="col-12 col-md-6">
            <strong>Developer:</strong> {game.developer}
          </div>

          <div className="col-12 col-md-6">
            <strong>Publisher:</strong> {game.publisher}
          </div>
        </div>
      </section>

      <hr />

      {/* Reviews */}
      <section className="reviews">
        <h2>Recent Reviews</h2>

        <div className="review-container">{reviewList}</div>

        <form onSubmit={handleReviewSubmit} className="mt-4">
          <h3>Write a Review</h3>

          {!currentUser && (
            <p className="alert alert-warning">
              Please <Link to="/signin">sign in</Link> to write a review.
            </p>
          )}

          <label htmlFor="review-text" className="visually-hidden">
            Add a review
          </label>
          <textarea
            id="review-text"
            name="text"
            className="form-control mb-3"
            rows="4"
            placeholder="Write your review..."
            value={newReview.text}
            onChange={handleReviewInputChange}
            disabled={!currentUser}
          />

          <button
            type="submit"
            className="btn btn-primary"
            disabled={!currentUser}
          >
            Submit Review
          </button>
        </form>
      </section>

      <hr />

      {/* Discussion */}
      <section className="discussion">
        <h2>Discussion Board</h2>
        {!currentUser && (
          <p className="alert alert-warning">
            Please <Link to="/signin">sign in</Link> to start a discussion.
          </p>
        )}
        <button
          className="btn btn-dark w-100 mb-2"
          onClick={handleDiscussionModalOpen}
          disabled={!currentUser}
        >
          Start a Discussion
        </button>

        {discussionList}
      </section>

      {/* Discussion pop-up modal */}
      <DiscussionModal
        show={showDiscussionModal}
        onHide={handleDiscussionModalClose}
        gameId={gameId}
      />
    </main>
  );
}

export default GamePage;
