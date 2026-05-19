import React from "react";
import { Link } from 'react-router';


export function Footer() {
return <footer class="site-footer">
    <div class="container px-3">
      <div class="footer-grid">
        <div>
          <p class="footer-tagline">
            Your personal game discovery platform.
          </p>
        </div>
        <div class="footer-links">
          <h2>Browse</h2>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Discover</a></li>
            <li><a href="#">Top Rated</a></li>
            <li><a href="#">New Releases</a></li>

            <li><NavLink to=""></NavLink></li>
            <li><a href="#">New Releases</a></li>
            <li><a href="#">New Releases</a></li>
            <li><a href="#">New Releases</a></li>
          </ul>
        </div>
        <div class="footer-links">
          <h2>Company</h2>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
        <hr class="footer-divider" />
        <p class="footer-copyright">
          © 2026 GameVault. All rights reserved.
        </p>
      </div>
      </div>
    </footer>
}
