function ProfilePage(props) {
  return (
    <main className="profile-page container">
      <header className="profile-header">
        <h1>John Doe</h1>
        <p className="text-muted">Joined April 2026</p>
      </header>
      <div className="row">
        <div class="col">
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
        <h2 className="">Games You've Played</h2>

        <div className="game-cards"></div>
      </section>

      <section className="comment-thread">
        <div className="comment-header">
          <h2>Comments</h2>

          <div className="add-comment">
            <input placeholder="Add a comment" />
            <button className="post-btn">Post comment</button>
          </div>
        </div>

        <div className="comment-list">
          <div className="comment">
            <div className="comment-info">
              <span className="author">Kojima</span>
              <span className="timestamp">May 20, 2026</span>
            </div>
            <div className="comment-text">Hi Sponge Bob</div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProfilePage;
