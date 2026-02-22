import React from 'react';
import Navbar from './Navbar';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      <Navbar />
      <div className="about-hero">
        <h1>Empowering Your Health</h1>
        <p className="hero-subtitle">Leading pharmaceutical inventory management since 2020</p>
      </div>

      <div className="about-content">
        <div className="about-card">
          <div className="about-icon">🏥</div>
          <h3>Verified Source</h3>
          <p>We work directly with certified pharmaceutical distributors to ensure every medicine is authentic and high-grade.</p>
        </div>
        <div className="about-card">
          <div className="about-icon">⭐</div>
          <h3>Quality First</h3>
          <p>Our Grade A certification from healthcare authorities ensures professional handling and storage of all inventory.</p>
        </div>
        <div className="about-card">
          <div className="about-icon">🌍</div>
          <h3>Global Standards</h3>
          <p>Consistently ranked in the world's Top 10 medical management platforms for security and reliability.</p>
        </div>
      </div>

      <div className="about-section">
        <div className="about-text-content">
          <h2>Our Story</h2>
          <p>MediStock started with a simple mission: to bridge the gap between quality medicine and the people who need it. We've built an inventory system that doesn't just manage stock, but ensures that health is always within reach.</p>
          <p>With our professional team and state-of-the-art logistics, we serve thousands of individuals and clinics every day.</p>
        </div>
      </div>

      <footer className="footer">
        <p>© 2026 MediStock. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AboutUs;
