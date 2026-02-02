import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

// Reusable Icon Component
const Icon = ({ name, className }) => {
  const icons = {
    education: (
      <svg className={className} fill="currentColor" viewBox="0 0 20 20">
        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.84L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.84l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
      </svg>
    ),
    food: (
      <svg className={className} fill="currentColor" viewBox="0 0 20 20">
        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
      </svg>
    ),
    medical: (
      <svg className={className} fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 00-1 1v3a1 1 0 00.293.707l3 3a1 1 0 001.414-1.414l-2.293-2.293V3a1 1 0 00-1-1z" clipRule="evenodd"/>
      </svg>
    ),
    emergency: (
      <svg className={className} fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
      </svg>
    ),
    step1: (
      <svg className={className} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    step2: (
      <svg className={className} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    step3: (
      <svg className={className} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    step4: (
      <svg className={className} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
  };
  return icons[name] || null;
};

const DashboardWelcome = () => {
  const navigate = useNavigate();

  const handleDonateClick = () => {
    navigate('/donate');
  };

  return (
    <div className="dashboard-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <h1 className="hero-title">Empower Change with Every Donation</h1>
          <p className="hero-subtitle">Join us in making a difference. Your support drives real impact in communities worldwide.</p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={handleDonateClick}>
              Donate Now
            </button>
            <a href="#how-it-works" className="btn-outline">
              How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Trust Signals Section */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item">
              <div className="icon-circle bg-green">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
              </div>
              <p className="trust-text">No login required</p>
            </div>
            <div className="trust-item">
              <div className="icon-circle bg-blue">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
                </svg>
              </div>
              <p className="trust-text">Secure payments</p>
            </div>
            <div className="trust-item">
              <div className="icon-circle bg-purple">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>
              <p className="trust-text">Privacy-friendly</p>
            </div>
            <div className="trust-item">
              <div className="icon-circle bg-orange">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <p className="trust-text">Instant impact tracking</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="section bg-white">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-icon-wrapper">
                <Icon name="step1" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Choose a Cause</h3>
              <p className="step-desc">Select the cause that resonates with you.</p>
            </div>
            <div className="step-card">
              <div className="step-icon-wrapper">
                <Icon name="step2" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Enter Basic Details</h3>
              <p className="step-desc">Provide simple information to proceed.</p>
            </div>
            <div className="step-card">
              <div className="step-icon-wrapper">
                <Icon name="step3" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Donate Securely</h3>
              <p className="step-desc">Complete your donation with confidence.</p>
            </div>
            <div className="step-card">
              <div className="step-icon-wrapper">
                <Icon name="step4" className="w-8 h-8" />
              </div>
              <h3 className="step-title">View Impact Instantly</h3>
              <p className="step-desc">See the difference your donation makes right away.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Causes Section */}
      <section id="causes" className="section bg-gray">
        <div className="container">
          <h2 className="section-title">Causes We Support</h2>
          <div className="causes-grid">
            <div className="cause-card">
              <div className="cause-icon">
                <Icon name="education" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Education</h3>
              <p className="step-desc">Support access to quality education for children in need.</p>
            </div>
            <div className="cause-card">
              <div className="cause-icon">
                <Icon name="food" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Food</h3>
              <p className="step-desc">Help provide nutritious meals to families facing hunger.</p>
            </div>
            <div className="cause-card">
              <div className="cause-icon">
                <Icon name="medical" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Medical</h3>
              <p className="step-desc">Aid in providing essential medical care and supplies.</p>
            </div>
            <div className="cause-card">
              <div className="cause-icon">
                <Icon name="emergency" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Emergency Relief</h3>
              <p className="step-desc">Respond to urgent needs in disaster-stricken areas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency & Trust Section */}
      <section className="section bg-white">
        <div className="container text-center">
          <h2 className="section-title">Transparency & Trust</h2>
          <p className="text-lg text-gray-600 mb-6">We prioritize your privacy and security in every donation.</p>
          <ul className="transparency-list">
            <li>No user accounts required – donate without signing up.</li>
            <li>Session-based donation flow – your data is handled securely during the process.</li>
            <li>Data not stored beyond the session – we respect your privacy.</li>
            <li>Simple and secure experience – focus on giving, not bureaucracy.</li>
          </ul>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="section bg-gray">
        <div className="container text-center">
          <h2 className="section-title">Your Impact Matters</h2>
          <p className="text-lg text-gray-600 mb-6">
            Every donation, no matter the size, creates ripples of change. Your generosity empowers communities, transforms lives, and builds a better future for those in need.
          </p>
          <p className="text-gray-600">
            See the real difference your support makes – instantly.
          </p>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Ready to Make a Difference?</h2>
          <p className="cta-text">Your donation today can change lives tomorrow. Join the movement.</p>
          <button className="btn-cta" onClick={handleDonateClick}>
            Donate Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default DashboardWelcome;
