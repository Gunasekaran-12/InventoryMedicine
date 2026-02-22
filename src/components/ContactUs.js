import React, { useState } from 'react';
import Navbar from './Navbar';
import './ContactUs.css';

const ContactUs = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! Our medical team will respond within 24 hours.');
    setEmail('');
    setName('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="contact-page-wrapper">
      <Navbar />

      <main className="contact-container">
        <div className="contact-header">
          <h1 className="contact-title">Get in Touch</h1>
          <p className="contact-subtitle">Have questions about our medical supplies? We're here to help you 24/7.</p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Contact Information */}
          <div className="contact-info-section">
            <div className="info-card">
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div className="info-text">
                  <h3>Our Headquarters</h3>
                  <p>123 Medical Park, Health City, CA 90210</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📞</div>
                <div className="info-text">
                  <h3>Call Support</h3>
                  <p>+1 (800) MEDI-HELP</p>
                  <p className="sub-text">Mon-Fri: 9am - 6pm EST</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">✉️</div>
                <div className="info-text">
                  <h3>Email Inquiries</h3>
                  <p>support@medistock.com</p>
                  <p className="sub-text">General: info@medistock.com</p>
                </div>
              </div>

              <div className="social-links">
                <h3>Follow Our Updates</h3>
                <div className="social-icons">
                  <span className="social-icon">🌐</span>
                  <span className="social-icon">📘</span>
                  <span className="social-icon">🐦</span>
                  <span className="social-icon">📸</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-section">
            <form onSubmit={handleSubmit} className="premium-contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                >
                  <option value="">Select an option</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Inventory Questions">Inventory Questions</option>
                  <option value="Order Support">Order Support</option>
                  <option value="Technical Issue">Technical Issue</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we assist you today?"
                  rows="6"
                  required
                />
              </div>

              <button type="submit" className="btn-send-message">
                Send Message <span className="btn-arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>© 2026 MediStock. Premium Medical Inventory Management.</p>
      </footer>
    </div>
  );
};

export default ContactUs;
