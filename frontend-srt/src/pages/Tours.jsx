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
            <img
              src="/tours-bg.png"
              alt="Tours Hero Background"
              className="tours-hero-image"
            />
            <div className="tours-hero-scrim"></div>
          </div>
          <div className="container relative z-10 tours-hero-content">
            <div className="tours-badge">
              <span className="badge-star">⭐</span>
              <span className="badge-text">Sri Lanka's Premier Tour Operator</span>
            </div>
            
            <h1 className="hero-title">
              Discover the Pearl of <span className="text-indian">Indian</span> <span className="text-ocean">Ocean</span>
            </h1>
            
            <p className="hero-subtitle">
              Unforgettable journeys through ancient temples, pristine beaches, wildlife
              sanctuaries, and misty tea plantations with expert local guides
            </p>

            <div className="tours-hero-actions">
              <button className="tours-btn tours-btn-browse">
                <span className="material-symbols-outlined btn-icon">calendar_today</span>
                Browse Tours
              </button>
              <button className="tours-btn tours-btn-custom">
                <span className="material-symbols-outlined btn-icon">call</span>
                Custom Tour
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Tours;
