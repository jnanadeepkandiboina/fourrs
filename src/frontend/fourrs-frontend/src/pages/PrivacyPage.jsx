import React from 'react';
import '../styles/PrivacyPage.css';

const PrivacyPage = () => {
  return (
    <div className="privacy-container">
      <div className="privacy-content">
        <h1>Privacy Policy for Fourrs</h1>

        <h2>Introduction</h2>
        <p>
          Welcome to the Privacy Policy for Fourrs. This page explains how we handle your information when you use our website. Fourrs is a simple online experiment where users can voluntarily donate ₹4 to access anonymized analytics. We're committed to being transparent about our practices. We don't collect more data than necessary, and we prioritize your privacy. This policy is written in plain language to make it easy to understand. If you have questions, feel free to reach out.
        </p>
        <p>
          At its core, Fourrs focuses on curiosity and data without any hidden motives. We use session-based access, meaning you don't need to create an account or log in. Payments are handled securely through a third-party service. Our goal is to reassure you that your privacy is respected throughout your interaction with the site. We'll break it down step by step in the sections below.
        </p>

        <h2>Data We Collect</h2>
        <p>
          We collect only the minimum information needed to run the experiment and process your donation. Here's what we gather:
        </p>
        <ul>
          <li>
            <strong>Name and Email:</strong> When you donate, we ask for your name and email address. This is used solely for payment confirmation. Razorpay, our payment processor, requires this to send you a receipt or confirmation email after a successful transaction. We don't use your email for newsletters, marketing, or anything else.
          </li>
          <li>
            <strong>Donation Timestamp:</strong> We record the exact time you make a donation. This helps us generate analytics, like showing trends in donation activity over hours or days.
          </li>
          <li>
            <strong>Approximate Location:</strong> Based on your IP address, we collect a rough location, such as your city or region. This is anonymized and used only for aggregated stats, like "donations from Mumbai today." We don't pinpoint your exact address or track your movements.
          </li>
          <li>
            <strong>Session Identifiers:</strong> For technical reasons, we use temporary session identifiers. These are like short codes that help manage your visit without storing personal details. They expire quickly and are not linked to your identity.
          </li>
        </ul>
        <p>
          We don't collect sensitive information like your full address, phone number, or any personal identifiers beyond what's listed. Everything is kept anonymous where possible.
        </p>

        <h2>Data We Do Not Collect</h2>
        <p>
          To keep things simple and private, we avoid collecting certain types of data altogether. Here's what we explicitly do not gather or store:
        </p>
        <ul>
          <li>
            <strong>Personal Identifiers:</strong> No usernames, passwords, or unique user IDs. Since there's no login system, we don't track who you are across visits.
          </li>
          <li>
            <strong>Payment Details:</strong> We do not store your credit card numbers, UPI IDs, or any banking information. Payments are fully handled by Razorpay, and we never see or save those details.
          </li>
          <li>
            <strong>Browsing History or Device Data:</strong> We don't track what pages you visit beyond the donation process, nor do we collect device information like your browser type or operating system unless it's necessary for basic functionality.
          </li>
          <li>
            <strong>Any Data for Marketing:</strong> No emails for promotions, no cookies for ads, and no sharing with third parties for commercial purposes.
          </li>
        </ul>
        <p>
          This approach ensures that your privacy isn't compromised. If you're concerned about online tracking, you'll find Fourrs to be a low-risk site.
        </p>

        <h2>Why We Collect Data</h2>
        <p>
          We collect data for specific, limited reasons related to the site's functionality. Let's explain each one briefly:
        </p>
        <ul>
          <li>
            <strong>For Payment Confirmation:</strong> Name and email are needed to confirm your donation via Razorpay. Without this, you wouldn't receive a receipt, which could be confusing.
          </li>
          <li>
            <strong>To Generate Analytics:</strong> Timestamps and locations help create the anonymized stats you see after donating. For example, knowing when donations happen allows us to show hourly trends, which is the core feature of Fourrs.
          </li>
          <li>
            <strong>To Improve the Site:</strong> Session identifiers ensure the site works smoothly during your visit. They help prevent errors, like losing your progress if the page refreshes.
          </li>
        </ul>
        <p>
          Our data collection is purposeful and minimal. We don't use it to profile users or make decisions about you. It's all about powering the experiment without overstepping.
        </p>

        <h2>How We Handle Payments</h2>
        <p>
          Payments on Fourrs are processed securely through Razorpay, a reputable third-party payment gateway. Here's how it works:
        </p>
        <ul>
          <li>
            <strong>Secure Processing:</strong> When you choose to donate ₹4, you're redirected to Razorpay's secure platform. They handle all payment details, including encryption and compliance with banking standards.
          </li>
          <li>
            <strong>No Data Storage by Us:</strong> We don't see or store your card details, UPI information, or transaction specifics. Razorpay takes care of that, and they follow strict security protocols.
          </li>
          <li>
            <strong>Confirmation Only:</strong> After payment, Razorpay sends a confirmation to your email (using the name and email you provided). We receive a basic notification that the donation was successful, but no financial data.
          </li>
        </ul>
        <p>
          Razorpay is PCI DSS compliant, meaning they meet high standards for payment security. This setup protects you from risks associated with online transactions. If you have issues with a payment, contact Razorpay directly through their support.
        </p>

        <h2>Session-Based Analytics Access</h2>
        <p>
          Fourrs uses a session-based system for accessing analytics, which means no permanent accounts or logins. Here's a closer look:
        </p>
        <ul>
          <li>
            <strong>How It Works:</strong> When you visit, you start a temporary session. If you donate, you unlock the analytics for that session. This access lasts until you close your browser or the session expires (usually after a short time).
          </li>
          <li>
            <strong>Use of Storage:</strong> We may use browser storage like sessionStorage or localStorage to remember your session temporarily. This helps display the analytics without reloading the page. It's not permanent and clears automatically.
          </li>
          <li>
            <strong>Anonymity:</strong> Sessions are not tied to your identity. You can access the site anonymously, and donating doesn't create a profile.
          </li>
        </ul>
        <p>
          This design keeps things simple and private. You control your session by how you use the site—no long-term tracking involved.
        </p>

        <h2>Data Security</h2>
        <p>
          We take reasonable steps to protect the data we collect. While no system is infallible, we focus on best practices:
        </p>
        <ul>
          <li>
            <strong>Encryption:</strong> All data transmission uses HTTPS to encrypt information in transit.
          </li>
          <li>
            <strong>Limited Access:</strong> Only the developer has access to the data, and it's stored securely on a hosted server with basic protections.
          </li>
          <li>
            <strong>Third-Party Reliance:</strong> For payments, we rely on Razorpay's security measures, which include fraud detection and encryption.
          </li>
          <li>
            <strong>Regular Checks:</strong> We review our setup periodically to ensure it's up to date.
          </li>
        </ul>
        <p>
          If a security issue arises, we'll address it promptly. Your trust is important, so we aim to be proactive.
        </p>

        <h2>Data Retention</h2>
        <p>
          We keep data for as short a time as possible:
        </p>
        <ul>
          <li>
            <strong>Temporary Storage:</strong> Session identifiers and timestamps are retained only during your active session and deleted shortly after.
          </li>
          <li>
            <strong>Analytics Data:</strong> Aggregated, anonymized stats are stored indefinitely for display, but individual donation details are not kept long-term.
          </li>
          <li>
            <strong>Payment-Related Info:</strong> Name and email are used for confirmation and then discarded unless needed for support.
          </li>
        </ul>
        <p>
          Our intent is minimal retention to reduce risks. We don't archive data for future use.
        </p>

        <h2>Your Rights</h2>
        <p>
          You have control over your data on Fourrs:
        </p>
        <ul>
          <li>
            <strong>Access and Deletion:</strong> Since we collect little, you can request details or deletion by contacting us. We'll respond promptly.
          </li>
          <li>
            <strong>Opt-Out:</strong> You can choose not to donate or provide information. The site works without it.
          </li>
          <li>
            <strong>Complaints:</strong> If you feel your privacy has been violated, let us know, and we'll investigate.
          </li>
        </ul>
        <p>
          We're here to help if needed.
        </p>

        <h2>Contact Us</h2>
        <p>
          For questions about this policy or your data, email us at remitfourrs@gmail.com. Include "Privacy Inquiry" in the subject. We aim to respond within a few days.
        </p>

        <h2>Updates to This Policy</h2>
        <p>
          We may update this policy occasionally. If we do, we'll note the changes here with a date. Major updates will be communicated via the site. Check back periodically.
        </p>
        <p>
          Thank you for using Fourrs. Your privacy matters to us.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPage;
