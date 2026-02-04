import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

// Reusable Icon Component
const Icon = ({ name, className }) => {
  const icons = {
    curiosity: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M19 3v4M17 5h4M12 19v-4M10 17h4M9 12a3 3 0 11-6 0 3 3 0 016 0zm12 0a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    ),
    boredom: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ),
    trust: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ),
    analytics: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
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

const FirstVisitPopup = ({ show, onClose, onDonate }) => {
  return (
    <div className={`popup-overlay ${show ? 'show' : ''}`} onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <h2>Quick Question</h2>
        <p>Would you send ₹4 to a stranger just to see how many others did?</p>
        <div className="popup-buttons">
          <button
            className="popup-donate-btn"
            onClick={() => {
              onDonate();
              onClose();
            }}
          >
            Yes, I'm curious
          </button>
          <button
            className="btn-outline"
            style={{ color: '#4b5563', borderColor: '#4b5563' }}
            onClick={onClose}
          >
            Nope, I respect my ₹4
          </button>
        </div>
      </div>
    </div>
  );
};

const DashboardWelcome = () => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisitedFourrs');
    if (!hasVisited) {
      setShowPopup(true);
      const timer = setTimeout(() => {
        setIsPopupVisible(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClosePopup = () => {
    localStorage.setItem('hasVisitedFourrs', 'true');
    setIsPopupVisible(false);
    setTimeout(() => {
      setShowPopup(false);
    }, 300); // Match CSS transition duration
  };

  const handleDonateClick = () => {
    navigate('/donate');
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Is this a charity or fundraising website?",
      answer: "No. Donate 4rs is not a charity, fundraiser, or social initiative. There are no NGOs, trusts, or care centers involved."
    },
    {
      question: "Where does my ₹4 actually go?",
      answer: "The ₹4 goes directly to the developer who built this project. This is clearly stated before payment, and you must acknowledge it to continue."
    },
    {
      question: "Why should I donate if it’s not helping anyone?",
      answer: "You don’t have to. People participate out of curiosity, not obligation. The value here is seeing the analytics — how many others chose to do the same small thing."
    },
    {
      question: "Why is the amount fixed at ₹4?",
      answer: "₹4 is intentional: Small enough to be pressure-free, Big enough to require a conscious decision, Low-risk and non-emotional. It keeps the experiment honest."
    },
    {
      question: "Do I need to create an account?",
      answer: "No. There are no accounts, no passwords, and no profiles. Everything is session-based."
    },
    {
      question: "How long can I view the analytics?",
      answer: "Analytics access is tied to your session. Once the session expires, access ends and a new donation is required to view analytics again."
    },
    {
      question: "Is my payment information safe?",
      answer: "Yes. Payments are handled securely by Razorpay. This website never stores your card, UPI, or banking details."
    },
    {
      question: "What data do you collect about me?",
      answer: "Only what’s necessary: Name and email (for payment confirmation), Temporary session data, Anonymous participation data for analytics. No tracking, profiling, or selling of data."
    },
    {
      question: "Can I get a refund?",
      answer: "No. The ₹4 payment is voluntary and non-refundable. Please donate only if you understand what this project is."
    },
    {
      question: "Is this project going to change in the future?",
      answer: "Possibly. This is an experiment. Features, analytics, or access rules may evolve — or the project may end."
    },
    {
      question: "Who can I contact if something goes wrong?",
      answer: "If you face a genuine issue (payment problems, access errors), you can contact the developer via the email listed on the site."
    }
  ];

  return (
    <div className="dashboard-page">
      {showPopup && <FirstVisitPopup show={isPopupVisible} onClose={handleClosePopup} onDonate={handleDonateClick} />}

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <h1 className="hero-title">
            Small Money. Big Curiosity. One Developer.
          </h1>

          <p className="hero-subtitle">
            This is not charity. This is not a noble cause.
            <br />
            This is an experiment.
            <br /><br />
            You send ₹4. I count it.
            <br />
            Then we both see how many people thought,
            <br />
            <em>“Eh, why not?”</em>
          </p>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={handleDonateClick}>
              Send ₹4
            </button>

            <a href="#how-it-works" className="btn-outline">
              See How This Works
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
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <p className="trust-text">
                <strong>No login required</strong> — Because I don’t care who you are.
              </p>
            </div>

            <div className="trust-item">
              <div className="icon-circle bg-blue">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <p className="trust-text">
                <strong>Secure payments</strong> — Your ₹4 travels safely.
              </p>
            </div>

            <div className="trust-item">
              <div className="icon-circle bg-purple">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59" />
                </svg>
              </div>
              <p className="trust-text">
                <strong>Privacy-friendly</strong> — I don’t track you. I track numbers.
              </p>
            </div>

            <div className="trust-item">
              <div className="icon-circle bg-orange">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <p className="trust-text">
                <strong>Instant impact tracking</strong> — You donate → numbers go up → brain happy.
              </p>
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
              <h3 className="step-title"> Decide if you’re curious</h3>
              <p className="step-desc">
                You’re not saving the world. You’re satisfying curiosity.
              </p>
            </div>

            <div className="step-card">
              <div className="step-icon-wrapper">
                <Icon name="step2" className="w-8 h-8" />
              </div>
              <h3 className="step-title"> Send ₹4 Not Too Much</h3>
              <p className="step-desc">
                Less than a packet of biscuits. More fun than scrolling reels.
              </p>
            </div>

            <div className="step-card">
              <div className="step-icon-wrapper">
                <Icon name="step3" className="w-8 h-8" />
              </div>
              <h3 className="step-title"> Transaction completes</h3>
              <p className="step-desc">
                No drama. No speeches. No guilt.
              </p>
            </div>

            <div className="step-card">
              <div className="step-icon-wrapper">
                <Icon name="step4" className="w-8 h-8" />
              </div>
              <h3 className="step-title"> Watch the numbers</h3>
              <p className="step-desc">
                See how many strangers did the same ridiculous thing.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Causes Section */}
      <section id="causes" className="section bg-gray">
        <div className="container">
          <h2 className="section-title">“Causes We Support” (reframed as motives)</h2>

          <div className="causes-grid">
            <div className="cause-card">
              <div className="cause-icon">
                <Icon name="curiosity" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Curiosity</h3>
              <p className="step-desc">
                What happens when thousands of people donate a tiny amount?
              </p>
            </div>

            <div className="cause-card">
              <div className="cause-icon">
                <Icon name="boredom" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Boredom</h3>
              <p className="step-desc">
                Sometimes ₹4 is cheaper than entertainment.
              </p>
            </div>

            <div className="cause-card">
              <div className="cause-icon">
                <Icon name="trust" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Internet Trust</h3>
              <p className="step-desc">
                Testing how much people trust a random developer.
              </p>
            </div>

            <div className="cause-card">
              <div className="cause-icon">
                <Icon name="analytics" className="w-8 h-8" />
              </div>
              <h3 className="step-title">Data & Analytics</h3>
              <p className="step-desc">
                The real product here is numbers, patterns, and graphs.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Transparency & Honesty Section */}
      <section className="section bg-white">
        <div className="container text-center">
          <h2 className="section-title">Radical Honesty</h2>
          <p className="text-lg text-gray-600 mb-6">Let’s be clear so no one feels tricked.</p>
          <div className="transparency-list">
            <p>This money goes directly to me, the developer.</p>
            <p>There is no NGO, no charity, no middleman.</p>
            <p>This site exists to observe behavior, not morality.</p>
            <p>You are donating knowingly, not emotionally.</p>
            <br/>
            <p>If that feels weird — good. That’s part of the experiment.</p>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="section bg-gray">
        <div className="container text-center">
          <h2 className="section-title">What’s the “Impact”?</h2>
          <p className="text-lg text-gray-600 mb-6">
            You are not feeding anyone. You are not funding education.
          </p>
          <p className="text-gray-600">
            You are contributing to:
            <br/>
            A live donation counter
            <br/>
            A social experiment
            <br/>
            One developer’s motivation to keep building weird things
            <br/><br/>
            Sometimes impact is just proving people will do small things for no reason.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-white faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-container">
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-item ${openFaqIndex === index ? 'open' : ''}`}>
                <div className="faq-question" onClick={() => toggleFaq(index)}>
                  <h3>{faq.question}</h3>
                  <span className="faq-icon">{openFaqIndex === index ? '−' : '+'}</span>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="faq-footer">
            <p>If you’ve read this far, you probably already understand the project better than most.</p>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Still Here?</h2>
          <p className="cta-text">If you’ve read this far, you’re already invested more than ₹4.</p>
          <button className="btn-cta" onClick={handleDonateClick}>
            Okay, Take My ₹4
          </button>
        </div>
      </section>
    </div>
  );
};

export default DashboardWelcome;
