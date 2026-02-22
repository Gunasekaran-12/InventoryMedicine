import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import Navbar from './Navbar';
import axios from 'axios';
import './Dashboard.css';

const API_BASE = 'http://localhost:3001';

const Dashboard = () => {
    const { isAuthenticated } = useAuth();
    const [featured, setFeatured] = useState([]);
    const [totalMeds, setTotalMeds] = useState(0);

    useEffect(() => {
        axios.get(`${API_BASE}/medicine`)
            .then((res) => {
                if (Array.isArray(res.data)) {
                    setTotalMeds(res.data.length);
                    setFeatured(res.data.slice(0, 6));
                }
            })
            .catch(() => { });
    }, []);

    return (
        <div className="dashboard-page">
            <Navbar />

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Your Trusted<br />
                        <span className="hero-highlight">Medicine Partner</span>
                    </h1>
                    <p className="hero-desc">
                        Browse from our wide range of quality medicines. Order easily,
                        manage your inventory, and keep your health on track.
                    </p>
                    <div className="hero-actions">
                        <Link to="/inventory" className="hero-btn hero-btn-primary">
                            🛒 Shop Now
                        </Link>
                        {!isAuthenticated && (
                            <Link to="/login" className="hero-btn hero-btn-outline">
                                Create Account
                            </Link>
                        )}
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="hero-pill">💊</div>
                </div>
            </section>

            {/* Stats */}
            <section className="stats-bar">
                <div className="stat-item">
                    <span className="stat-number">{totalMeds}+</span>
                    <span className="stat-label">Medicines</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">12</span>
                    <span className="stat-label">Categories</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">5K+</span>
                    <span className="stat-label">Customers</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">A+</span>
                    <span className="stat-label">Quality Grade</span>
                </div>
            </section>

            {/* Featured Products */}
            {featured.length > 0 && (
                <section className="featured-section">
                    <h2 className="section-title">Featured Medicines</h2>
                    <p className="section-subtitle">Popular picks from our inventory</p>
                    <div className="featured-grid">
                        {featured.map(med => (
                            <div key={med.id} className="featured-card">
                                <div className="featured-img-wrap">
                                    <img src={med.image} alt={med.name} />
                                </div>
                                <div className="featured-card-body">
                                    <h3>{med.name}</h3>
                                    <div className="featured-card-footer">
                                        <span className="featured-price">₹{med.rate}</span>
                                        <span className={`featured-stock ${(med.stock ?? 0) === 0 ? 'out' : ''}`}>
                                            {med.stock != null && med.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="featured-cta">
                        <Link to="/inventory" className="hero-btn hero-btn-primary">View All Medicines →</Link>
                    </div>
                </section>
            )}

            {/* Why Choose Us */}
            <section className="why-section">
                <h2 className="section-title">Why Choose MediStock?</h2>
                <div className="why-grid">
                    <div className="why-card">
                        <div className="why-icon">🏥</div>
                        <h3>Verified Quality</h3>
                        <p>All medicines are sourced from certified pharmaceutical manufacturers with strict quality control.</p>
                    </div>
                    <div className="why-card">
                        <div className="why-icon">⚡</div>
                        <h3>Fast Delivery</h3>
                        <p>Get your medicines delivered within 24 hours with our express delivery service.</p>
                    </div>
                    <div className="why-card">
                        <div className="why-icon">💰</div>
                        <h3>Best Prices</h3>
                        <p>Competitive pricing with regular discounts and offers on all healthcare products.</p>
                    </div>
                    <div className="why-card">
                        <div className="why-icon">🔒</div>
                        <h3>Secure Orders</h3>
                        <p>Your data and orders are protected with enterprise-grade security at every step.</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="dashboard-footer">
                <p>© 2026 MediStock. All rights reserved. | Your Health, Our Priority.</p>
            </footer>
        </div>
    );
};

export default Dashboard;
