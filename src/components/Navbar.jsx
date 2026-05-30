import React, { useState } from 'react';
import { Link } from "react-router";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom px-3">
      <Link
        className="navbar-brand d-flex align-items-center gap-2"
        to="/"
      >
        <img
          src='/img/logo.png'
          alt="Website logo of a joystick and a controller"
        />
      </Link>

      <div id="nav-links">
        <header>
          <Link to="/">Game Vault</Link>
        </header>

        <Link to="/gamediscovery">Discover</Link>
        <Link to="/contactus">Contact Us</Link>
      </div>

      <div className="nav-spacer"></div>

      <div className="nav-right">
        <div id="hamburger-menu">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="mobile-nav"
            >
            <i className="fa fa-bars" aria-hidden="true"></i>
            <span className="visually-hidden">Menu</span>
          </button>
        </div>

        <div id="profile">
          <Link to="/profile">
            <i className="fa fa-user-circle" aria-hidden="true"></i>
            <span className="visually-hidden">Profile</span>
          </Link>
        </div>
      </div>

        {menuOpen && (
          <ul id="mobile-nav">
            <li>
              <Link to="/" onClick={() => setMenuOpen(false)}>
                Game Vault
              </Link>
            </li>

            <li>
              <Link to="/gamediscovery" onClick={() => setMenuOpen(false)}>
                Discover
              </Link>
            </li>

            <li>
              <Link to="/contactus" onClick={() => setMenuOpen(false)}>
                Contact Us
              </Link>
            </li>
          </ul>
        )}
    </nav>
  );
}

export default Navbar;