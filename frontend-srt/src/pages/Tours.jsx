import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import './Tours.css';

const Tours = () => {
  return (
    <>
      <Header />
      <main className="tours-page-main">
        <section className="tours-hero">
          <div className="tours-hero-bg">
            <div className="tours-hero-scrim"></div>
          </div>
          <div className="container relative z-10 text-center">
            <h1 className="hero-title">Tours</h1>
            <p className="hero-subtitle text-white">Our exclusive tour packages are coming soon.</p>
          </div>
        </section>

        <section className="tours-blank-content container">
          <div className="blank-message">
            <h2>Under Construction</h2>
            <p>We are currently designing premium tour packages to give you the best experience in Sri Lanka. Please check back soon or contact us to plan a custom itinerary!</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Tours;
