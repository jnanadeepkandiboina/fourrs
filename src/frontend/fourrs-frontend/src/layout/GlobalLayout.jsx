import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer'; // Import the new Footer
import '../styles/Layout.css';

const GlobalLayout = () => {
  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
      <Footer /> {/* Add the Footer component here */}
    </div>
  );
};

export default GlobalLayout;
