import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import avatar1 from '../images/images1.jpeg';
import avatar2 from '../images/images2.jpeg';
import avatar3 from '../images/images3.jpeg';
import avatar4 from '../images/images4.jpeg';
import avatar5 from '../images/images5.jpeg';
import avatar6 from '../images/images6.jpeg';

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

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Clients Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"They completely transformed my kitchen. The attention to detail was incredible and the team was professional from start to finish. Highly recommend!"</p>
              <div className="testimonial-author">
                <img src={avatar1} alt="Marcus Johnson" className="testimonial-avatar" />
                <div>
                  <strong>Marcus Johnson</strong>
                  <span>Homeowner, Atlanta</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"Excellent work on our bathroom remodel. Finished ahead of schedule and the quality exceeded our expectations. We will definitely use them again."</p>
              <div className="testimonial-author">
                <img src={avatar2} alt="Sofia Ramirez" className="testimonial-avatar" />
                <div>
                  <strong>Sofia Ramirez</strong>
                  <span>Homeowner, Miami</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"The flooring installation was flawless. The crew was respectful of our home and cleaned up perfectly every day. Fantastic experience overall."</p>
              <div className="testimonial-author">
                <img src={avatar3} alt="Linh Nguyen" className="testimonial-avatar" />
                <div>
                  <strong>Linh Nguyen</strong>
                  <span>Homeowner, Houston</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"We hired them for a full home renovation and could not be happier. Fair pricing, great communication, and stunning results. Our house looks brand new!"</p>
              <div className="testimonial-author">
                <img src={avatar4} alt="David Patel" className="testimonial-avatar" />
                <div>
                  <strong>David Patel</strong>
                  <span>Homeowner, Chicago</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"From the quote to the final walkthrough, everything was seamless. I am so proud to show off my new living room. True craftsmen at work!"</p>
              <div className="testimonial-author">
                <img src={avatar5} alt="Amara Okafor" className="testimonial-avatar" />
                <div>
                  <strong>Amara Okafor</strong>
                  <span>Homeowner, New York</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"Professional, punctual, and affordable. They painted the entire exterior of our house and it looks absolutely amazing. Neighbors keep asking who we used!"</p>
              <div className="testimonial-author">
                <img src={avatar6} alt="Thomas Kowalski" className="testimonial-avatar" />
                <div>
                  <strong>Thomas Kowalski</strong>
                  <span>Homeowner, Denver</span>
                </div>
              </div>
            </div>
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
