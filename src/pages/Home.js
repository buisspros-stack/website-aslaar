import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Transform Your House Into Your Dream Home</h1>
          <p>Professional house reforming and renovation services for modern living. Please contact me, I am very interested in helping you achieve your dream home.</p>
          <Link to="/contact" className="cta-button">
            Get a Free Quote
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👷</div>
              <h3>Expert Team</h3>
              <p>Highly skilled and experienced professionals with decades of combined expertise</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⏱️</div>
              <h3>On-Time Delivery</h3>
              <p>We respect your time and guarantee projects are completed on schedule</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Competitive Pricing</h3>
              <p>High-quality work at affordable prices with transparent cost estimates</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✅</div>
              <h3>Quality Guarantee</h3>
              <p>We stand behind our work with comprehensive warranties and guarantees</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-preview">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-item">
              <h3>Kitchen Renovation</h3>
              <p>Modern kitchen designs with premium fixtures and appliances</p>
            </div>
            <div className="service-item">
              <h3>Bathroom Remodeling</h3>
              <p>Complete bathroom transformations with updated layouts and finishes</p>
            </div>
            <div className="service-item">
              <h3>Flooring Installation</h3>
              <p>Expert installation of hardwood, tile, laminate, and vinyl flooring</p>
            </div>
            <div className="service-item">
              <h3>Painting & Finishing</h3>
              <p>Professional interior and exterior painting services</p>
            </div>
          </div>
          <div className="view-all-service">
            <Link to="/services" className="secondary-button">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Start Your Renovation Project?</h2>
          <p>Contact us today for a free consultation and custom quote</p>
          <Link to="/contact" className="cta-button">
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
