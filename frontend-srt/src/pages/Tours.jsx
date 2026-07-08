import React, { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import './Tours.css';

const sampleTours = [
  {
    id: 1,
    title: "Cultural Heritage Tour",
    category: "Heritage",
    rating: "4.9",
    reviews: 124,
    duration: "7 Days / 6 Nights",
    description: "Explore the ancient kingdoms, sacred temples, and rich history of Sri Lanka's cultural triangle.",
    highlights: ["Sigiriya Rock Fortress", "Temple of the Tooth", "Dambulla Cave Temple"],
    price: "$650",
    image: "https://images.unsplash.com/photo-1588598198321-97368d4076e3?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Wild Safari Adventure",
    category: "Wildlife",
    rating: "4.8",
    reviews: 89,
    duration: "5 Days / 4 Nights",
    description: "Get up close with elephants, leopards, and exotic birds in the pristine national parks.",
    highlights: ["Yala National Park", "Udawalawe Safari", "Turtle Hatchery"],
    price: "$520",
    image: "https://images.unsplash.com/photo-1544648710-d8be47c5d9bd?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Beach Bliss Escape",
    category: "Beaches",
    rating: "4.7",
    reviews: 156,
    duration: "6 Days / 5 Nights",
    description: "Relax on golden sands, surf the waves, and enjoy the tropical coastal vibe.",
    highlights: ["Mirissa Whale Watching", "Unawatuna Beach", "Galle Fort"],
    price: "$480",
    image: "https://images.unsplash.com/photo-1596815064285-45ed8a9c0463?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Scenic Hill Country",
    category: "Nature",
    rating: "5.0",
    reviews: 210,
    duration: "4 Days / 3 Nights",
    description: "Travel through misty mountains, endless tea estates, and cascading waterfalls.",
    highlights: ["Ella Train Ride", "Nine Arch Bridge", "Nuwara Eliya"],
    price: "$390",
    image: "https://images.unsplash.com/photo-1605347065968-3e4b785d0e74?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    title: "Ultimate Sri Lanka",
    category: "All-in-One",
    rating: "4.9",
    reviews: 302,
    duration: "14 Days / 13 Nights",
    description: "The complete island experience covering culture, wildlife, beaches, and hills.",
    highlights: ["Cultural Triangle", "Hill Country", "Southern Beaches"],
    price: "$1,250",
    image: "https://images.unsplash.com/photo-1620608552917-8faec481f964?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 6,
    title: "Honeymoon Retreat",
    category: "Romantic",
    rating: "4.8",
    reviews: 75,
    duration: "8 Days / 7 Nights",
    description: "A perfect romantic getaway featuring luxury resorts, private dinners, and sunset cruises.",
    highlights: ["Luxury Boutique Hotels", "Private Beach Dinner", "Couples Spa"],
    price: "$890",
    image: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&q=80&w=800",
  }
];

const categories = ["All Tours", "Heritage", "Wildlife", "Beaches", "Nature", "All-in-One", "Romantic"];

const Tours = () => {
  const [activeCategory, setActiveCategory] = useState('All Tours');

  const filteredTours = activeCategory === 'All Tours'
    ? sampleTours
    : sampleTours.filter(tour => tour.category === activeCategory);

  return (
    <>
      <Header />
      <main className="tours-page-main">
        {/* HERO SECTION */}
        <section className="tours-hero">
          <div className="tours-hero-bg">
            <img
              src="/tours-bg.png"
              alt="Sri Lanka Tours"
              className="tours-hero-image"
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80&w=2000" }}
            />
            <div className="tours-hero-scrim"></div>
          </div>
          <div className="container relative z-10 tours-hero-content">
            <div className="tours-badge">
              <span className="material-symbols-outlined badge-star">hotel_class</span>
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
              <button className="tours-btn tours-btn-browse" onClick={() => document.getElementById('tour-packages').scrollIntoView({ behavior: 'smooth' })}>
                <span className="material-symbols-outlined btn-icon">explore</span>
                Explore Packages
              </button>
              <button className="tours-btn tours-btn-custom">
                <span className="material-symbols-outlined btn-icon">support_agent</span>
                Plan Custom Tour
              </button>
            </div>
          </div>
        </section>

        {/* TOUR PACKAGES SECTION */}
        <section id="tour-packages" className="tours-packages-section">
          <div className="container">
            <div className="section-header text-center">
              <h2 className="section-title">Our Handpicked <span className="text-highlight">Packages</span></h2>
              <p className="section-desc">
                Choose from our expertly crafted tour itineraries designed to give you the best experience of Sri Lanka.
              </p>
            </div>

            {/* FILTERS */}
            <div className="tours-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* TOURS GRID */}
            <div className="tours-grid">
              {filteredTours.map((tour) => (
                <div key={tour.id} className="tour-card">
                  <div className="tour-card-header">
                    <img src={tour.image} alt={tour.title} className="tour-image" />
                    <div className="tour-category-badge">{tour.category}</div>
                  </div>
                  <div className="tour-card-body">
                    <div className="tour-meta">
                      <div className="tour-rating">
                        <span className="material-symbols-outlined star-icon">star</span>
                        <span className="rating-val">{tour.rating}</span>
                        <span className="reviews-count">({tour.reviews} reviews)</span>
                      </div>
                      <div className="tour-duration">
                        <span className="material-symbols-outlined duration-icon">schedule</span>
                        {tour.duration}
                      </div>
                    </div>
                    <h3 className="tour-title">{tour.title}</h3>
                    <p className="tour-desc">{tour.description}</p>
                    
                    <div className="tour-highlights">
                      <p className="highlights-title">Key Highlights:</p>
                      <ul>
                        {tour.highlights.map((highlight, index) => (
                          <li key={index}>
                            <span className="material-symbols-outlined check-icon">check_circle</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="tour-card-footer">
                    <div className="tour-price-wrap">
                      <span className="price-label">Starting from</span>
                      <span className="tour-price">{tour.price}</span>
                    </div>
                    <div className="tour-card-actions">
                      <button className="tour-btn-outline">Details</button>
                      <button className="tour-btn-primary">Book Now</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US SECTION */}
        <section className="tours-features-section">
          <div className="container">
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon-wrap">
                  <span className="material-symbols-outlined">directions_car</span>
                </div>
                <h4>Comfortable Transport</h4>
                <p>Travel in modern, air-conditioned vehicles with experienced drivers.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon-wrap">
                  <span className="material-symbols-outlined">map</span>
                </div>
                <h4>Expert Local Guides</h4>
                <p>Discover hidden gems and rich history with our certified tour guides.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon-wrap">
                  <span className="material-symbols-outlined">verified</span>
                </div>
                <h4>Best Price Guarantee</h4>
                <p>Enjoy premium experiences at the most competitive rates in Sri Lanka.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon-wrap">
                  <span className="material-symbols-outlined">support_agent</span>
                </div>
                <h4>24/7 Support</h4>
                <p>We are always available to assist you throughout your journey.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Tours;

