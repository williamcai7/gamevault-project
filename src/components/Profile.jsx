function ProfilePage(props) {
  return (
    <main className="profile-page container">
      <header className="profile-header">
        <h1>John Doe</h1>
        <p class="text-muted">Joined April 2026</p>
      </header>
      <div class="row">
        <div class="col">
          <p class="header-number">8</p>
          <p>Games</p>
        </div>
        <div class="col">
          <p class="header-number">4</p>
          <p>Reviews</p>
        </div>
        <div class="col">
          <p class="header-number">5</p>
          <p>Comments</p>
        </div>

        <div class="col">
          <a class="btn btn-dark btn-sm mb-3" href="./register.html">
            Register
          </a>
          <a class="btn btn-dark btn-sm mb-3" href="./login.html">
            Login
          </a>
        </div>
      </div>
      <section className="games-played">
        <h2 className="">Games You've Played</h2>

        <div className="game-cards">

        </div>
      </section>
    </main>
  );
}

export default ProfilePage;