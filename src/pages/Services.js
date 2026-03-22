import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

function Services() {
  const services = [
    {
      id: 1,
      title: 'Kitchen Renovation',
      icon: '🍳',
      description: 'Transform your kitchen with modern designs, premium fixtures, and state-of-the-art appliances. We handle everything from layout planning to final installation.',
      features: ['Cabinet Design', 'Countertop Installation', 'Lighting Design', 'Appliance Selection']
    },
    {
      id: 2,
      title: 'Bathroom Remodeling',
      icon: '🛁',
      description: 'Create your perfect bathroom with spa-like features, modern fixtures, and efficient layouts that maximize space and comfort.',
      features: ['Vanity Installation', 'Shower/Tub Design', 'Tile Work', 'Fixture Upgrades']
    },
    {
      id: 3,
      title: 'Flooring Installation',
      icon: '🏠',
      description: 'Expert installation of premium flooring materials including hardwood, tile, laminate, vinyl, and natural stone.',
      features: ['Hardwood Flooring', 'Tile Installation', 'Laminate Options', 'Vinyl Flooring']
    },
    {
      id: 4,
      title: 'Painting & Finishing',
      icon: '🎨',
      description: 'Professional interior and exterior painting services using premium paints and techniques for a flawless finish.',
      features: ['Interior Painting', 'Exterior Painting', 'Drywall Finishing', 'Texture Work']
    },
    {
      id: 5,
      title: 'Electrical Work',
      icon: '⚡',
      description: 'Safe and efficient electrical installations, upgrades, and repairs by licensed professionals.',
      features: ['Panel Upgrades', 'New Circuits', 'Lighting Installation', 'Smart Home Integration']
    },
    {
      id: 6,
      title: 'Plumbing Services',
      icon: '🚰',
      description: 'Complete plumbing solutions including installations, repairs, and upgrades using quality materials.',
      features: ['Pipe Installation', 'Fixture Upgrades', 'Leak Repairs', 'Water System Design']
    }
  ];

  return (
    <div className="services-page">
      {/* Header */}
      <section className="services-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive house reforming solutions for every project</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-list">
        <div className="container">
          <div className="services-grid-full">
            {services.map((service) => (
              <div key={service.id} className="service-card-large">
                <div className="service-icon-large">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-features">
                  <h4>What's Included:</h4>
                  <ul>
                    {service.features.map((feature, index) => (
                      <li key={index}>✓ {feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process">
        <div className="container">
          <h2>Our Process</h2>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Consultation</h3>
              <p>We meet with you to understand your vision, budget, and timeline</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Quote & Planning</h3>
              <p>Detailed estimate and project plan customized to your needs</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Execution</h3>
              <p>Professional installation with regular progress updates</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Final Inspection</h3>
              <p>Quality check and walkthrough to ensure your complete satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta">
        <div className="container">
          <h2>Ready to Start Your Project?</h2>
          <p>Let's discuss your renovation needs and get started today</p>
          <Link to="/contact" className="cta-button">
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Services;
