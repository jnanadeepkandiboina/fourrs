import React from 'react';
import { useNavigate } from 'react-router-dom';

function maskEmail(email) {
  if (!email || !email.includes("@")) return "****";

  const [name, domain] = email.split("@");

  if (name.length <= 2) {
    return "**@" + domain;
  }

  return name.slice(0, 2) + "****@" + domain;
}

export default function DonorTable({ data }) {
  const navigate = useNavigate();

  return (
    <div className="analytics-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.75rem' }}>
        <h3 style={{ margin: 0, border: 'none', padding: 0 }}>Top Donors</h3>
        <button
          onClick={() => navigate('/donors')}
          style={{
            background: 'none',
            border: 'none',
            color: '#2e7d32',
            cursor: 'pointer',
            fontWeight: '500',
            fontSize: '0.9rem'
          }}
        >
          View All →
        </button>
      </div>

      <div className="table-container">
        <table width="100%" cellPadding="12">
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>Username</th>
              <th style={{ textAlign: 'left' }}>Email</th>
              <th style={{ textAlign: 'left' }}>Donations</th>
              <th style={{ textAlign: 'left' }}>Last Donation</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                <td>{row.username}</td>
                <td>{maskEmail(row.email)}</td>
                <td>₹4 x {row.donationCount}</td>
                <td>{new Date(row.lastDonationAt).toLocaleString()}</td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', color: '#666' }}>
                  No donors found in this period.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
