import React, { useState, useEffect } from 'react';
import { useParams } from "react-router";
import ReactPlayer from 'react-player';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { getDatabase, ref, set as firebaseSet, onValue, push } from 'firebase/database';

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
      <i
        key={`full-${i}`}
        className="fa-solid fa-star"
        aria-hidden="true"
      />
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

  return stars
}

// Game page component
function GamePage({ games }) {
  const { gameId } = useParams();

  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ user: "", text: "" })

  const [discussions, setDiscussions] = useState([]);
  const [showDiscussionModal, setShowDiscussionModal] = useState(false);
  const [newDiscussion, setNewDiscussion] = useState({ title: "", content: "", author: "" });

  useEffect(() => {
    const db = getDatabase();

    const gameRef = ref(db, `games/${gameId}`);
    // getting the game data
    const unregisterFunction = onValue(gameRef, (snapshot) => {
      const gameData = snapshot.val();

      console.log("Firebase data:", gameData);

      setGame(gameData);
      if (gameData) {
        // getting reviews
        const reviewsObject = gameData.reviews || {};

        const reviewKeys = Object.keys(reviewsObject);

        const reviewsArray = reviewKeys.map((key) => {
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

        const discussionsArray = discussionKeys.map((key) => {
          const singleDiscussionCopy = { ...discussionsObject[key] }; // copy discussion at key
          singleDiscussionCopy.key = key; // save the key
          return singleDiscussionCopy;
        });

        setDiscussions(discussionsArray);
      }

      setLoading(false);
    });
    // clean up
    return () => unregisterFunction();
  }, [gameId]);

  if (loading) {
    return <p>Loading...</p>;
  }

  // review submission
  async function handleReviewSubmit(e) {
    e.preventDefault();

    if (!newReview.user.trim() || !newReview.text.trim()) {
      return;
    }
    // probably remove the user field and just use user profile once we have login
    const review = {
      user: newReview.user,
      text: newReview.text,
    };

    const db = getDatabase();
    const reviewsRef = ref(db, `games/${gameId}/reviews`);

    try {
      await push(reviewsRef, review);

      setNewReview({
        user: "",
        text: ""
      });
    }
    catch (err) {
      console.error("Failed to save review:", err);
    }
  }

  // discussion submission
  async function handleDiscussionSubmit(e) {
    e.preventDefault();

    if (
      !newDiscussion.title.trim() ||
      !newDiscussion.content.trim() ||
      !newDiscussion.author.trim()
    ) {
      return;
    }

    const discussion = {
      title: newDiscussion.title,
      content: newDiscussion.content,
      author: newDiscussion.author,
      date: new Date().toLocaleDateString(),
      replies: 0
    };

    const db = getDatabase();
    const discussionsRef = ref(db, `games/${gameId}/discussions`);

    try {
      await push(discussionsRef, discussion);

      setNewDiscussion({
        title: "",
        content: "",
        author: ""
      });

      setShowDiscussionModal(false);
    } catch (err) {
      console.error(err);
    }
  }

  // in cases where we don't have icons for it like Apple Macintosh we filter it out
  const platforms = game.parent_platforms.map(({ platform }) => platform).filter((platform) => platformIcons[platform.slug]);

  // genres
  const genreName = game.genres?.map((genre) => genre.name).join(" • ");

  const genreList = game.genres?.map((genre) => genre.name).join(", ")

  // aria label on platform icons
  const platformNames = platforms.map((platform) => platform.name).join(", ");

  // Plaftform icons
  const platformIconsList = platforms.map((platform) => {
    const icon = platformIcons[platform.slug];

    if (platform.slug === "nintendo") {
      return (
        <i
          key={platform.id}
          className={icon}
          aria-hidden="true"
        />
      );
    }

    return (
      <i
        key={platform.id}
        className={`fa-brands ${icon}`}
        aria-hidden="true"
      />
    );
  });

  // reviews 
  const reviewList = reviews.map((review) => (
    <div
      key={review.key}
      className="review"
    >
      <p>
        <strong>{review.user}</strong>
      </p>

      <p>{review.text}</p>
    </div>
  ));

  // discussion board
  const discussionList = discussions.map((post) => (
    <div
      key={post.key}
      className="card mb-3"
    >
      <div className="card-body">

        <div className="d-flex justify-content-between">

          <strong>{post.title}</strong>

          <small className="text-muted">
            {post.date}
          </small>

        </div>

        <small className="text-muted">
          {post.replies} replies
        </small>

      </div>
    </div>
  ));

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

          <h1>{game.name}</h1>

          <p className="genres">
            {genreName} {/*eg: Action. Adventure. Fighting. */}
          </p>

          <div
            className="rating"
            role="img"
            aria-label={`Rating ${game.rating} out of 5`}
          >
            {addStars(game.rating)}
            <span>
              {game.rating} ({game.reviews_count} reviews)
            </span>
          </div>

          <div className="platforms" role="img" aria-label={`Available on ${platformNames}`}>
            {platformIconsList}
          </div>

          <div className="d-grid gap-2">
            <button className="btn btn-primary">
              Add
            </button>

            <button className="btn btn-secondary">
              Other Action
            </button>
          </div>

        </div>

      </section>

      <hr />
      {/* Summary */}
      <section className="summary">
        <h2>Summary</h2>

        <p>
          {game.summary}
        </p>
      </section>

      <hr />

      {/* Details */}
      <section className="details">

        <h2>Details</h2>

        <div className="row g-3">

          <div className="col-12 col-md-6">
            <strong>Genre:</strong>{" "}
            {genreList}
          </div>

          <div className="col-12 col-md-6">
            <strong>Release:</strong>{" "}
            {game.released || "To be released"}
          </div>

          <div className="col-12 col-md-6">
            <strong>Developer:</strong>{" "}
            {game.developer}
          </div>

          <div className="col-12 col-md-6">
            <strong>Publisher:</strong>{" "}
            {game.publisher}
          </div>

        </div>

      </section>

      <hr />

      {/* Reviews */}
      <section className="reviews">
        <h2>Recent Reviews</h2>

        <div className="review-container">

          {reviewList}

        </div>

        <form onSubmit={handleReviewSubmit} className="mt-4" >
          <h3>Write a Review</h3>

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Your username"
            value={newReview.user}
            onChange={(e) =>
              setNewReview({
                ...newReview,
                user: e.target.value,
              })
            }
          />

          <textarea
            className="form-control mb-3"
            rows="4"
            placeholder="Write your review..."
            value={newReview.text}
            onChange={(e) =>
              setNewReview({
                ...newReview,
                text: e.target.value,
              })
            }
          />

          <button
            type="submit"
            className="btn btn-primary"
          >
            Submit Review
          </button>
        </form>

      </section>

      <hr />

      {/* Discussion */}
      <section className="discussion">

        <h2>Discussion Board</h2>

        <button className="btn btn-dark w-100 mb-2" onClick={() => setShowDiscussionModal(true)}>
          Start a Discussion
        </button>

        {discussionList}

      </section>

      {/* Discussion pop-up modal */}
      <Modal
        show={showDiscussionModal}
        onHide={() => setShowDiscussionModal(false)}
      >
        <Modal.Header closeButton>
          <Modal.Title>Create Discussion</Modal.Title>
        </Modal.Header>

        <Modal.Body>

          <form onSubmit={handleDiscussionSubmit}>

            <input
              className="form-control mb-3"
              placeholder="Username"
              value={newDiscussion.author}
              onChange={(e) =>
                setNewDiscussion({
                  ...newDiscussion,
                  author: e.target.value
                })
              }
            />

            <input
              className="form-control mb-3"
              placeholder="Discussion title"
              value={newDiscussion.title}
              onChange={(e) =>
                setNewDiscussion({
                  ...newDiscussion,
                  title: e.target.value
                })
              }
            />

            <textarea
              className="form-control mb-3"
              rows="4"
              placeholder="What do you want to discuss?"
              value={newDiscussion.content}
              onChange={(e) =>
                setNewDiscussion({
                  ...newDiscussion,
                  content: e.target.value
                })
              }
            />

            <Button
              variant="primary"
              type="submit"
            >
              Create Discussion
            </Button>

          </form>

        </Modal.Body>
      </Modal>
    </main>
  );
}

export default GamePage;