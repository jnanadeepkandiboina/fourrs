import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { sessionService } from '../services/sessionService';
import { paymentService } from '../services/paymentService'; // Import the new service
import './DonationForm.css';

const DonationFormPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [ownerAcknowledged, setOwnerAcknowledged] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) {
      setError('Name and email are required.');
      return;
    }
    if (!agreed || !ownerAcknowledged) {
      setError('You must agree to the terms and acknowledge the donation recipient.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      // Step 1: Create the donation session
      const sessionResponse = await sessionService.createSession(name, email, []);
      if (!sessionResponse.success || !sessionResponse.data.sessionId) {
        throw new Error(sessionResponse.message || 'Failed to create session.');
      }

      const { sessionId } = sessionResponse.data;
      sessionStorage.setItem('sessionId', sessionId);

      // Step 2: Simulate payment and notify the backend
      // In a real app, this would be in the payment gateway's success callback.
      const paymentResponse = await paymentService.notifyPaymentSuccess(sessionId);
      if (!paymentResponse.success) {
        throw new Error(paymentResponse.message || 'Payment notification failed.');
      }

      // Step 3: Redirect to analytics on full success
      navigate('/analytics');

    } catch (err) {
      console.error("Full donation flow failed:", err);
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="donation-form">
        <h2>Start Your Donation</h2>
        <p>Join the movement by making a one-time ₹4 contribution.</p>

        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label className="cause-label">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            I agree to the terms and conditions.
          </label>
          <label className="cause-label">
            <input
              type="checkbox"
              checked={ownerAcknowledged}
              onChange={(e) => setOwnerAcknowledged(e.target.checked)}
            />
            I understand this donation is only belongs to developer, not for any trust or care center.
          </label>
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="donate-button primary-action" disabled={loading}>
          {loading ? 'Processing...' : 'Proceed to Donate ₹4'}
        </button>
      </form>
    </div>
  );
};

export default DonationFormPage;
