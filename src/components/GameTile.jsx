import React from "react";

export default function GameTile({ game }) {
  return (
    <a className="game-tile" href={`/games/${game.id}`}>
      <div className="game-tile-img">
        <img src={game.img} alt={game.title} />
      </div>

      <div className="game-tile-body">
        <div className="game-tile-title">{game.title}</div>
        <div className="game-tile-genre">{game.genre}</div>
        <div className="game-tile-rating">
          <i className="fa-solid fa-star"></i> {game.rating} ({game.reviewCount})
        </div>
      </div>

      <div className="game-tile-price">${game.price.toFixed(2)}</div>
    </a>
  );
}