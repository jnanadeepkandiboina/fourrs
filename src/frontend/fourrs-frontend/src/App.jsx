import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';
import DonationFormPage from './pages/DonationFormPage';
import DonorListPage from './pages/DonorListPage';
import GlobalLayout from './layout/GlobalLayout';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<GlobalLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/donate" element={<DonationFormPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/donors" element={<DonorListPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
