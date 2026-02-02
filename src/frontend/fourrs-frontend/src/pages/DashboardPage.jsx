import React from 'react';
import DashboardWelcome from '../features/dashboard/DashboardWelcome';
import '../features/dashboard/Dashboard.css';

// The DashboardPage is now the primary public-facing onboarding page.
// It no longer needs to check for auth or donation status.
const DashboardPage = () => {
  return (
    <div className="dashboard-page">
      <DashboardWelcome />
    </div>
  );
};

export default DashboardPage;
