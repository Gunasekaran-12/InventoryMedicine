import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';
import './Navbar.css';

const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const { getTotalQuantity } = useCart();
    const navigate = useNavigate();
    const cartCount = getTotalQuantity();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="navbar">
            <Link to="/" className="navbar-brand">
                <span className="brand-icon">💊</span>
                <span className="brand-text">MediStock</span>
            </Link>
            <nav className="navbar-links">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/inventory" className="nav-link">Shop</Link>
                <Link to="/about-us" className="nav-link">About</Link>
                <Link to="/contact-us" className="nav-link">Contact</Link>

                {isAuthenticated ? (
                    <>
                        <Link to="/cart-summary" className="nav-link nav-cart-link">
                            🛒 Cart{cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </Link>
                        <span className="nav-user-greeting">Hi, {user.name}</span>
                        <button onClick={handleLogout} className="nav-btn nav-btn-outline">Sign Out</button>
                    </>
                ) : (
                    <Link to="/login" className="nav-btn nav-btn-primary">Sign In</Link>
                )}
            </nav>
        </header>
    );
};

export default Navbar;
