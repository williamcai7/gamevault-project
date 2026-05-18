import React from 'react';
import { useParams } from "react-router-dom";

function GamePage() {
  const { gameId } = useParams();

  const game = games.find(
    (g) => g.id === gameId
  );

  if (!game) {
    return <h2>Game not found</h2>;
  }
  return (
    <main className="game-page container-fluid">

      {/* Trailer + Hero */}
      <section className="hero row g-4">

        <div className="trailer-box">
          <span>Trailer play button or embeded goes here</span>
        </div>

        <div className="game-info">

          <img
            src={game.cover}
            alt={`${game.name} cover art`}
            className="game-cover"
          />

          <h1>{game.name}</h1>

          <p className="genres">
            {game.genres.join(" • ")} {/*eg: Action. Adventure. Fighting. */}
          </p>

          <div
            className="rating"
            role="img"
            aria-label={`Rating ${game.rating} out of 5`}
          >
            <i className="fa-solid fa-star" aria-hidden="true"></i>
            <i className="fa-solid fa-star" aria-hidden="true"></i>
            <i className="fa-solid fa-star" aria-hidden="true"></i>
            <i className="fa-solid fa-star" aria-hidden="true"></i>
            <i className="fa-solid fa-star-half-stroke" aria-hidden="true"></i>

            <span>
              {game.rating} ({game.reviewCount} reviews)
            </span>
          </div>

          <div className="platforms" role="img" aria-label="Available on Windows, Steam, Xbox, PlayStation, and console">
            <i className="fa-brands fa-windows" aria-hidden="true"></i>
            <i className="fa-brands fa-steam" aria-hidden="true"></i>
            <i className="fa-brands fa-xbox" aria-hidden="true"></i>
            <i className="fa-brands fa-playstation" aria-hidden="true"></i>
            <i className="fa-solid fa-gamepad" aria-hidden="true"></i>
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
            {game.genres.join(", ")}
          </div>

          <div className="col-12 col-md-6">
            <strong>Release:</strong>{" "}
            {game.release}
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

          {game.reviews.map((review) => (
            <div
              key={review.user}
              className="review"
            >
              <p>
                <strong>
                  {review.user}
                </strong>
              </p>

              <p>
                {review.text}
              </p>
            </div>
          ))}

        </div>

      </section>

      <hr />

      {/* Discussion */}
      <section className="discussion">

        <h2>Discussion Board</h2>

        <button className="btn btn-dark w-100 mb-2">
          Start a Discussion
        </button>

        {game.discussions.map((post) => (
          <div
            key={post.title}
            className="card mb-3"
          >
            <div className="card-body">

              <div className="d-flex justify-content-between">

                <strong>
                  {post.title}
                </strong>

                <small className="text-muted">
                  {post.date}
                </small>

              </div>

              <small className="text-muted">
                {post.replies} replies
              </small>

            </div>
          </div>
        ))}

      </section>

    </main>
  );
}

export default GamePage;