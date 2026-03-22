import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

function About() {
  const team = [
    {
      id: 1,
      name: 'John Anderson',
      role: 'Founder & Lead Architect',
      bio: 'With over 20 years of experience in home renovation and design.'
    },
    {
      id: 2,
      name: 'Maria Garcia',
      role: 'Design Director',
      bio: 'Specializing in modern and contemporary home designs.'
    },
    {
      id: 3,
      name: 'David Williams',
      role: 'Project Manager',
      bio: 'Ensures every project is delivered on time and within budget.'
    },
    {
      id: 4,
      name: 'Lisa Wong',
      role: 'Lead Contractor',
      bio: 'Expert in complex renovations and structural work.'
    }
  ];

  return (
    <div className="about">
      {/* Header */}
      <section className="about-header">
        <div className="container">
          <h1>About House Reformer</h1>
          <p>Your trusted partner in home renovation and design</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="container">
          <h2>Our Story</h2>
          <p>
            House Reformer was founded on the belief that every homeowner deserves a beautiful, functional living space 
            that reflects their unique style and meets their needs. With over 15 years of combined experience, our team 
            has successfully transformed hundreds of houses into dream homes.
          </p>
          <p>
            We pride ourselves on our commitment to quality, attention to detail, and customer satisfaction. From kitchen 
            renovations to complete home transformations, we bring expertise, creativity, and professionalism to every project.
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="mission-values">
        <div className="container">
          <div className="mission-value-grid">
            <div className="mv-card">
              <h3>Our Mission</h3>
              <p>To deliver exceptional house renovation services that exceed customer expectations and transform living spaces into beautiful, functional homes that our clients love.</p>
            </div>
            <div className="mv-card">
              <h3>Our Vision</h3>
              <p>To be the most trusted and preferred house reforming company, known for quality craftsmanship, innovative solutions, and outstanding customer service.</p>
            </div>
            <div className="mv-card">
              <h3>Our Values</h3>
              <ul>
                <li>Excellence in craftsmanship</li>
                <li>Customer satisfaction first</li>
                <li>Honest communication</li>
                <li>Timely project completion</li>
                <li>Sustainable practices</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose House Reformer?</h2>
          <div className="why-grid">
            <div className="why-item">
              <div className="why-icon">🏆</div>
              <h3>Proven Track Record</h3>
              <p>250+ completed projects with 98% customer satisfaction rate</p>
            </div>
            <div className="why-item">
              <div className="why-icon">👨‍🔧</div>
              <h3>Expert Team</h3>
              <p>Licensed, experienced professionals dedicated to quality</p>
            </div>
            <div className="why-item">
              <div className="why-icon">💎</div>
              <h3>Quality Materials</h3>
              <p>We use premium materials and latest renovation techniques</p>
            </div>
            <div className="why-item">
              <div className="why-icon">💰</div>
              <h3>Fair Pricing</h3>
              <p>Competitive rates with transparent, detailed quotes</p>
            </div>
            <div className="why-item">
              <div className="why-icon">📞</div>
              <h3>Great Communication</h3>
              <p>Regular updates and easy access to project managers</p>
            </div>
            <div className="why-item">
              <div className="why-icon">✅</div>
              <h3>Warranty Guarantee</h3>
              <p>We stand behind our work with comprehensive warranties</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <div className="container">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            {team.map(member => (
              <div key={member.id} className="team-member">
                <div className="member-avatar">👤</div>
                <h3>{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <p className="member-bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to Work With Us?</h2>
          <p>Let's discuss your renovation project and bring your dream home to life</p>
          <Link to="/contact" className="cta-button">
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;
