import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Signup from './auth/Signup';
import Login from './auth/Login';
import OtpVerify from './auth/OtpVerify';
import Dashboard from './auth/Dashboard';
import './App.css';

const Home = () => (
  <div className="welcome-container">
    <h1>Welcome to Fourrs</h1>
    <p>Your trusted platform for making a difference.</p>
    <div className="nav-links">
      <Link to="/signup" className="nav-button">Get Started</Link>
      <Link to="/login" className="nav-button secondary">Login</Link>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-otp" element={<OtpVerify />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
