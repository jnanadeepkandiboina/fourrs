import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-left">
          <span className="copyright">© 2024 Fourrs</span>
          <span className="philosophy">Transparency at scale.</span>
        </div>
        <div className="footer-right">
          <nav className="footer-nav">
            <Link to="/about" className="footer-link">About</Link>
            <Link to="/privacy" className="footer-link">Privacy</Link>
            <Link to="/terms" className="footer-link">Terms</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
