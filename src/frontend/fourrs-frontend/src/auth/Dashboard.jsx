import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import http from '../api/http';

const Dashboard = () => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const response = await http.get('/api/test/hello');
        setMessage(response.data.message);
      } catch (err) {
        setError('Failed to fetch protected data. You might not be authenticated.');
        console.error('Dashboard fetch error:', err);
      }
    };
    fetchMessage();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="welcome-container">
      <h2>Dashboard</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p className="error-message">{error}</p>}
      <button onClick={handleLogout} className="nav-button secondary">
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
