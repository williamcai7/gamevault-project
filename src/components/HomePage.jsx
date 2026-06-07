import React, { useState, useMemo } from 'react';

import gamesJson from '../data/10games.json';
const GAMES_DATA = gamesJson.games.map(game => ({
  id: game.id,
  title: game.name,
  genre: game.genres.map(g => g.name).join(' · '),
  rating: game.rating,
  reviewCount: game.reviews_count,
  img: game.background_image,
  price: game.price,   // add this line
}));

// const GAMES_DATA = [
//   {
//     id: 0,
//     title: 'Cyber Punk',
//     genre: 'Action · Adventure',
//     rating: 4.5,
//     reviewCount: 1234,
//     price: 69.99,
//     img: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg',
//   },
//   {
//     id: 1,
//     title: 'Elden Ring',
//     genre: 'RPG · Souls-Like',
//     rating: 4.8,
//     reviewCount: 876,
//     price: 59.99,
//     img: 'https://upload.wikimedia.org/wikipedia/en/b/b9/Elden_Ring_Box_art.jpg',
//   },
//   {
//     id: 2,
//     title: 'Persona 5 Royal',
//     genre: 'RPG',
//     rating: 4.9,
//     reviewCount: 502,
//     price: 59.99,
//     img: 'https://upload.wikimedia.org/wikipedia/en/b/b0/Persona_5_cover_art.jpg',
//   },
//   {
//     id: 3,
//     title: 'Hollow Knight',
//     genre: 'Metroidvania · Difficult',
//     rating: 4.7,
//     reviewCount: 2100,
//     price: 15.99,
//     img: 'https://upload.wikimedia.org/wikipedia/en/d/de/Hollow_Knight_2026_cover_art.jpg',
//   },
//   {
//     id: 4,
//     title: 'Final Fantasy VII: Remake',
//     genre: 'RPG · Action',
//     rating: 4.6,
//     reviewCount: 340,
//     price: 69.99,
//     img: 'https://upload.wikimedia.org/wikipedia/en/c/ce/FFVIIRemake.png',
//   },
// ];

const HERO_FEATURES = [
  {
    icon: 'fa-solid fa-gamepad',
    title: 'Track Games',
    description: 'Build your personal library of played and wishlist titles.',
  },
  {
    icon: 'fa-solid fa-star',
    title: 'Write Reviews',
    description: 'Rate and review games to help the community decide.',
  },
  {
    icon: 'fa-solid fa-magnifying-glass',
    title: 'Discover',
    description: 'Get recommendations tailored to your taste.',
  },
];

function GameTile({ game }) {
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

function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedGenres, setSelectedGenres] = useState(new Set());
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(70);

  const ALL_GENRES = useMemo(() => [
  ...new Set(GAMES_DATA.flatMap(g => g.genre.split(' · ')))
  ], []);

  const filteredGames = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return GAMES_DATA.filter
      (game => {
        if (q && !game.title.toLowerCase().includes(q) && !game.genre.toLowerCase().includes(q)) return false;
        if (selectedGenres.size > 0 && ![...selectedGenres].every(g => game.genre.split(' · ').includes(g))) return false;
        if (game.rating < minRating) return false;
        if (maxPrice < 70 && game.price > maxPrice) return false; // needs price as number
        return true;
      });
  }, [searchQuery, selectedGenres, minRating, maxPrice]);
  
  const gameElements = filteredGames.map((game) => {
    return <GameTile key={game.id} game={game} />;
  });

  const heroFeatureElements = HERO_FEATURES.map((feature) => (
    <div className="hero-feature" key={feature.title}>
      <i className={feature.icon}></i>
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
    </div>
  ));

  const genrePillElements = ALL_GENRES.map(genre => (
    <button
      key={genre}
      className={`genre-pill ${selectedGenres.has(genre) ? 'active' : ''}`}
      onClick={() => {
        setSelectedGenres(prev => {
          const next = new Set(prev);
          next.has(genre) ? next.delete(genre) : next.add(genre);
          return next;
        });
      }}
    >
      {genre}
    </button>
  ));

  return (
    <main>

      {/* hero */}
      <section className="hero">
        <h1>Discover Your Next Favorite Game!</h1>
        <p>
          GameVault is your new go-to platform for game recommendations, reviews,
          and tracking everything you've played. Find hidden gems, share your thoughts,
          and build your personal game library.
        </p>

      <div className="hero-features">{heroFeatureElements}</div>

      </section>

      {/* search bar */}
      <div className="home-search-strip">
        <input type="text" placeholder="Search games..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <button className="search-btn">
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
        <button className={`filter-btn ${showFilters ? 'active' : ''}`} onClick={() => setShowFilters(v => !v)}>
          <i className="fa-solid fa-sliders"></i> Filter
        </button>
      </div>
        
      {showFilters && (
        <div className="filter-panel">

          {/* Genre */}
          <div className="filter-group">
            <label>Genre</label>
            <div className="genre-pills">{genrePillElements}</div>
          </div>

          {/* Min Rating */}
          <div className="filter-group">
            <label>Min Rating</label>
            <div className="rating-btns">
              {[0, 4, 4.5, 4.8].map(r => (
                <button
                  key={r}
                  className={`rating-btn ${minRating === r ? 'active' : ''}`}
                  onClick={() => setMinRating(r)}
                >
                  {r === 0 ? 'Any' : `⭐ ${r}+`}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price */}
          <div className="filter-group">
            <label>Max Price: {maxPrice >= 70 ? 'Any' : `$${maxPrice}`}</label>
            <input
              type="range"
              min="0" max="70" step="5"
              value={maxPrice}
              onChange={e => setMaxPrice(+e.target.value)}
            />
          </div>

          {/* Clear */}
          <button onClick={() => { setSelectedGenres(new Set()); setMinRating(0); setMaxPrice(70); }}>
            Clear Filters
          </button>

        </div>
)}

      

      {/* game grid */}
      <section className="games-section">
        <h2>Popular Games 
             {searchQuery && (
              <span className="results-count">
                {' '}— {filteredGames.length} result{filteredGames.length !== 1 ? 's' : ''}
              </span>
            )}
        </h2>
        {filteredGames.length > 0 ? (
          <div className="games-grid">
            {gameElements}
          </div>
        ) : (
          <div className="no-results">
            <i className="fa-solid fa-circle-xmark"></i>
            <p>No games found for "<strong>{searchQuery}</strong>".</p>
            <button onClick={() => setSearchQuery('')}>Clear search</button>
          </div>
          )}
        </section>
    </main>
  );
}

export default HomePage;