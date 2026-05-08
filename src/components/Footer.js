import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">✦ tiptastic</span>
          <p>Handcrafted press-on nails made with love. ✨</p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/gallery">Shop</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/about">About</Link>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
        </div>

        <div className="footer-social">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="footer-ig-btn"
          >
            Follow us on Instagram ↗
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Tiptastic. All rights reserved. Made with 🌸</p>
      </div>
    </footer>
  );
}
