import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { authService } from './authService';

const OtpVerify = () => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  if (!email) {
    navigate('/login');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await authService.verifyOtp(email, otp);
      if (data.success && data.data.token) {
        localStorage.setItem('token', data.data.token);
        alert('Verification successful! You are now logged in.');
        navigate('/dashboard'); // Redirect to a protected dashboard
      } else {
        setError(data.message || 'Invalid OTP or token not received.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Verify OTP</h2>
      <p>An OTP has been sent to {email}.</p>
      <div>
        <label>Email</label>
        <input type="email" value={email} readOnly disabled />
      </div>
      <div>
        <label>OTP</label>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          maxLength="6"
          required
        />
      </div>
      {error && <p className="error-message">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? 'Verifying...' : 'Verify'}
      </button>
    </form>
  );
};

export default OtpVerify;
