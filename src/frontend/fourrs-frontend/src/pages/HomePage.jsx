import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => (
  <div className="welcome-container">
    <h1>Welcome to Fourrs</h1>
    <p>Your trusted platform for making a difference.</p>
    <div className="nav-links">
      <Link to="/signup" className="nav-button">Get Started</Link>
      <Link to="/login" className="nav-button secondary">Login</Link>
    </div>
  </div>
);

export default HomePage;
