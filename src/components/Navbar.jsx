import React from 'react';
import { Link } from "react-router";
import HamburgerMenu from './HamburgerMenu.jsx';

function Navbar(props) {

  // If logged in, go to profile, otherwise sign in (when clicking profile icon)
  const profileLink = props.currentUser ? `/profile/${props.currentUser.uid}` : "/signin";
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white px-3 site-navbar">
      <Link
        className="navbar-brand d-flex align-items-center gap-2"
        to="/"
      >
        <img
          src='/img/logo.png'
          alt="Website logo of a joystick and a controller"
        />
      </Link>

      <header className="site-title">
        <Link to="/">Game Vault</Link>
      </header>


      <div className="nav-spacer"></div>

      <div className="nav-right">

        <div id="nav-links">
          <Link to="/gamediscovery">Discover</Link>
          <Link to="/contactus">Contact Us</Link>
        </div>

        <div id="hamburger-menu">
            <HamburgerMenu currentUser={props.currentUser}/>
        </div>

        <div id="profile">
          <Link to={profileLink}>
            <i className="fa fa-user-circle" aria-hidden="true"></i>
            <span className="visually-hidden">Profile</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;