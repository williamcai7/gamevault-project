import React from 'react';
import { Link } from "react-router";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom px-3">
      <Link
        className="navbar-brand d-flex align-items-center gap-2"
        to="/"
      >
        <img
          src="../img/logo.png"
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
          <button type="button">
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
    </nav>
  );
}

export default Navbar;