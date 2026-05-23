import React, { useState, useMemo } from 'react';

//this is just hardcoded data, will replace with API data later
const GAMES_DATA = [
  {
    id: 1,
    title: 'Cyber Punk',
    genre: 'Action · Adventure',
    rating: 4.5,
    reviewCount: 1234,
    price: '$69.99',
    img: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg',
  },
  {
    id: 2,
    title: 'Elden Ring',
    genre: 'RPG · Souls-Like',
    rating: 4.8,
    reviewCount: 876,
    price: '$59.99',
    img: 'https://upload.wikimedia.org/wikipedia/en/b/b9/Elden_Ring_Box_art.jpg',
  },
  {
    id: 3,
    title: 'Persona 5 Royal',
    genre: 'RPG',
    rating: 4.9,
    reviewCount: 502,
    price: '$59.99',
    img: 'https://upload.wikimedia.org/wikipedia/en/b/b0/Persona_5_cover_art.jpg',
  },
  {
    id: 4,
    title: 'Hollow Knight',
    genre: 'Metroidvania · Difficult',
    rating: 4.7,
    reviewCount: 2100,
    price: '$15.99',
    img: 'https://upload.wikimedia.org/wikipedia/en/d/de/Hollow_Knight_2026_cover_art.jpg',
  },
  {
    id: 5,
    title: 'Final Fantasy VII: Remake',
    genre: 'RPG · Action',
    rating: 4.6,
    reviewCount: 340,
    price: '$69.99',
    img: 'https://upload.wikimedia.org/wikipedia/en/c/ce/FFVIIRemake.png',
  },
];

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

function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return GAMES_DATA;
    return GAMES_DATA.filter(
      (game) =>
        game.title.toLowerCase().includes(q) ||
        game.genre.toLowerCase().includes(q)
    );
  }, [searchQuery]);
  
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

        <div className="hero-features">
          {HERO_FEATURES.map((feature) => (
            <div className="hero-feature" key={feature.title}>
              <i className={feature.icon}></i>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* search bar */}
      <div className="home-search-strip">
        <input type="text" placeholder="Search games..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <button className="search-btn">
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
        <button className="filter-btn">
          <i className="fa-solid fa-sliders"></i> Filter
        </button>
      </div>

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
            {filteredGames.map((game) => (
              <a className="game-tile" href={`/games/${game.id}`} key={game.id}>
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
                <div className="game-tile-price">{game.price}</div>
              </a>
            ))}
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