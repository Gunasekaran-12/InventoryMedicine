import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';
import Navbar from './Navbar';
import './CartSummaryPage.css';

const CartSummaryPage = () => {
  const { cart, removeFromCart, getTotalQuantity, getTotalAmount } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  return (
    <div className="cart-summary-page">
      <Navbar />

      <main className="cart-content">
        <div className="summary-header">
          <h2 className="summary-title">Your Health Cart</h2>
          <p className="summary-subtitle">Review your selected medicines before checkout</p>
        </div>

        <div className="summary-details">
          {cart.length > 0 ? (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image-wrapper">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-rate">Rate: ₹{item.rate}</p>
                  <p className="item-qty">Quantity: {item.quantity}</p>
                  <p className="item-total">Subtotal: ₹{item.quantity * item.rate}</p>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="btn-remove" title="Remove Item">
                  Remove
                </button>
              </div>
            ))
          ) : (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <p>Your cart is empty.</p>
              <Link to="/inventory" className="btn btn-primary shop-now-btn">Shop Medicines Now</Link>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="checkout-summary">
            <div className="summary-card">
              <div className="summary-row">
                <span>Total Items:</span>
                <span>{getTotalQuantity()}</span>
              </div>
              <div className="summary-row total">
                <span>Total Amount:</span>
                <span>₹{getTotalAmount()}</span>
              </div>
              <button className="btn btn-checkout">Proceed to Checkout</button>
            </div>
          </div>
        )}

        <div className="cart-footer">
          <Link to="/inventory" className="back-to-shop">← Back to Shop</Link>
        </div>
      </main>
    </div>
  );
};

export default CartSummaryPage;
