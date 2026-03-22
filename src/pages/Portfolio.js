import React, { useState } from 'react';
import './Portfolio.css';

function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Modern Kitchen Remodel',
      category: 'kitchen',
      image: '🍳',
      description: 'Complete kitchen renovation with custom cabinets and granite countertops'
    },
    {
      id: 2,
      title: 'Luxurious Bathroom Design',
      category: 'bathroom',
      image: '🛁',
      description: 'Spa-like bathroom with heated floors and modern fixtures'
    },
    {
      id: 3,
      title: 'Hardwood Flooring Installation',
      category: 'flooring',
      image: '🏠',
      description: 'Premium hardwood flooring throughout the entire main floor'
    },
    {
      id: 4,
      title: 'Interior Painting Refresh',
      category: 'painting',
      image: '🎨',
      description: 'Complete interior paint refresh with accent walls'
    },
    {
      id: 5,
      title: 'Kitchen and Bath Combo',
      category: 'kitchen',
      image: '🍳',
      description: 'Combined kitchen and bathroom renovation project'
    },
    {
      id: 6,
      title: 'Elegant Tile Bathroom',
      category: 'bathroom',
      image: '🛁',
      description: 'Stunning tile work with marble accents'
    },
    {
      id: 7,
      title: 'Laminate Flooring Upgrade',
      category: 'flooring',
      image: '🏠',
      description: 'Modern laminate flooring for durability and style'
    },
    {
      id: 8,
      title: 'Exterior Home Painting',
      category: 'painting',
      image: '🎨',
      description: 'Professional exterior painting for curb appeal'
    }
  ];

  const categories = [
    { name: 'All', value: 'all' },
    { name: 'Kitchen', value: 'kitchen' },
    { name: 'Bathroom', value: 'bathroom' },
    { name: 'Flooring', value: 'flooring' },
    { name: 'Painting', value: 'painting' }
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="portfolio">
      {/* Header */}
      <section className="portfolio-header">
        <div className="container">
          <h1>Our Portfolio</h1>
          <p>Showcasing our finest house renovation projects</p>
        </div>
      </section>

      {/* Filter */}
      <section className="portfolio-filter-section">
        <div className="container">
          <div className="filter-buttons">
            {categories.map(cat => (
              <button
                key={cat.value}
                className={`filter-btn ${selectedCategory === cat.value ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.value)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="portfolio-grid-section">
        <div className="container">
          <div className="portfolio-grid">
            {filteredProjects.map(project => (
              <div key={project.id} className="portfolio-item">
                <div className="portfolio-image">{project.image}</div>
                <div className="portfolio-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a href="#details" className="view-details">View Details →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="portfolio-stats">
        <div className="container">
          <h2>Our Success By The Numbers</h2>
          <div className="stats-grid">
            <div className="stat">
              <h3>250+</h3>
              <p>Completed Projects</p>
            </div>
            <div className="stat">
              <h3>98%</h3>
              <p>Customer Satisfaction</p>
            </div>
            <div className="stat">
              <h3>15+</h3>
              <p>Years of Experience</p>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <p>Team Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2>Client Testimonials</h2>
          <div className="testimonials-grid">
            <div className="testimonial">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Outstanding work! The team transformed our kitchen into our dream space. Highly professional and within budget."</p>
              <h4>- Sarah Johnson</h4>
            </div>
            <div className="testimonial">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Excellent communication and attention to detail. Our bathroom renovation exceeded all expectations!"</p>
              <h4>- Michael Chen</h4>
            </div>
            <div className="testimonial">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Professional, punctual, and perfect results. We'll definitely work with them again for our next project."</p>
              <h4>- Emily Rodriguez</h4>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Portfolio;
