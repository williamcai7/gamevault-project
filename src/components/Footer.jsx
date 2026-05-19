import React from "react";
import { NavLink } from 'react-router';


export default function Footer() {
return <footer className="site-footer">
    <div className="container px-3">
      <div className="footer-grid">
        <div>
          <p className="footer-tagline">
            Your personal game discovery platform.
          </p>
        </div>
        <div className="footer-links">
          <h2>Browse</h2>
          <ul>
            <li><NavLink to="/index">Home</NavLink></li>
            <li><NavLink to="/gamediscovery">Discover</NavLink></li>
          </ul>
        </div>
        <div className="footer-links">
          <h2>Company</h2>
          <ul>
            <li><NavLink to="/aboutus">About Us</NavLink></li>
            <li><NavLink to="/contactus">Contact Us</NavLink></li>
            <li><NavLink to="/privacypolicy">Privacy Policy</NavLink></li>
            <li><NavLink to="/terms">Terms Of Service</NavLink></li>
          </ul>
        </div>
        <hr className="footer-divider" />
        <p className="footer-copyright">
          © 2026 GameVault. All rights reserved.
        </p>
      </div>
      </div>
    </footer>
}
