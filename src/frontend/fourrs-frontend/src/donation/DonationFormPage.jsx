import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { sessionService } from '../services/sessionService';
import { paymentService } from '../services/paymentService'; // Import the new service
import './DonationForm.css';

const DonationFormPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [ownerAcknowledged, setOwnerAcknowledged] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false); // New state for verification
  const navigate = useNavigate();

  const openRazorpayCheckout = async (sessionId) => {
    try {
      // 1️⃣ Create Razorpay order (₹4)
      const orderRes = await paymentService.createOrder(sessionId, 4);

      if (!orderRes.success) {
        throw new Error(orderRes.message || 'Failed to create payment order');
      }

      const { orderId, amount, currency } = orderRes.data;

      // 2️⃣ Razorpay options
      const options = {
        key: "rzp_test_SBZZqA3roWLwVQ", // ⚠️ TEST KEY ONLY
        amount,
        currency,
        name: "Donate 4rs",
        description: "One-time ₹4 donation",
        order_id: orderId,

        handler: async function (response) {
          setIsVerifying(true); // show overlay

          try {
            await paymentService.verifyPayment({
              sessionId,
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature
            });

            navigate('/analytics'); // overlay disappears naturally

          } catch (err) {
            console.error("Payment verification failed", err);
            setError("Payment verification failed. Please contact support.");
            setIsVerifying(false); // hide overlay only on error
          }
        },

        prefill: {
          name,
          email
        },

        theme: {
          color: "#4f46e5"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error("Razorpay error:", err);
      setError(err.message || "Unable to start payment.");
    }
  };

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
      // 1️⃣ Create donation session
      const sessionResponse = await sessionService.createSession(name, email, [], isAnonymous);
      if (!sessionResponse.success || !sessionResponse.data.sessionId) {
        throw new Error(sessionResponse.message || 'Failed to create session.');
      }

      const { sessionId } = sessionResponse.data;
      sessionStorage.setItem('sessionId', sessionId);

      // 2️⃣ Open Razorpay checkout
      setLoading(false);
      await openRazorpayCheckout(sessionId);

    } catch (err) {
      console.error("Donation flow failed:", err);
      setError(err.message || 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };



  return (
    <div className="form-container">
      {isVerifying && (
        <div className="overlay">
          <div className="overlay-content">
            <div className="loader"></div>
            <p className="overlay-text">Verifying your payment…</p>
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit} className="donation-form">
        <h2>Before You Send ₹4</h2>
        <p>
          This is not charity.
          <br />
          This is a tiny experiment powered by curiosity.
        </p>

        <div className="form-group">
          <label htmlFor="name">What should I call you?</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name (or nickname)"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Where can I send the receipt?</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email for payment confirmation"
            required
          />
        </div>

        {/* <div className="form-group">
          <label>Do you want to stay anonymous in analytics?</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="isAnonymous"
                checked={isAnonymous === true}
                onChange={() => setIsAnonymous(true)}
              />
              Yes, hide me in the numbers
            </label>
            <label>
              <input
                type="radio"
                name="isAnonymous"
                checked={isAnonymous === false}
                onChange={() => setIsAnonymous(false)}
              />
              No, I’m okay being counted
            </label>
          </div>
        </div> */}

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
            I understand this ₹4 goes directly to the developer — not to any charity, trust, or cause.
          </label>
        </div>

        {error && <p className="error-message">{error}</p>}

        <button
          type="submit"
          className="donate-button primary-action"
          disabled={loading}
        >
          {loading ? 'Waking the Numbers…' : 'Send ₹4 & See the Analytics'}
        </button>

        <p className="form-footnote">
          One-time payment • No subscriptions • No guilt
        </p>
      </form>
    </div>
  );
};

export default DonationFormPage;
