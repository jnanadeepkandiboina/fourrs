import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="logo-section">
          <Link to="/" className="logo-link">
            <span className="logo-text">Fourrs</span>
          </Link>
        </div>

        <div className="nav-section">
          <nav className="main-nav">
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
            >
              Home
            </NavLink>

            <NavLink
              to="/analytics"
              className={({ isActive }) => `header-link ${isActive ? 'active' : ''}`}
            >
              Analytics
            </NavLink>

            <NavLink
              to="/donate"
              className="header-link"
            >
              Donate
            </NavLink>
          </nav>
        </div>

        <div className="user-section">
          <Link to="/donate" className="nav-button small">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
