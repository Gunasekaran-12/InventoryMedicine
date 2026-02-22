import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';
import Navbar from './Navbar';
import axios from 'axios';
import './Inventory.css';

const API_BASE = 'http://localhost:3001';

const Inventory = () => {
  const [showForm, setShowForm] = useState(false);
  const [showAuthChoice, setShowAuthChoice] = useState(false);
  const { addToCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [medicines, setMedicines] = useState([]);
  const [selectedCounts, setSelectedCounts] = useState({});
  const [initialStocks, setInitialStocks] = useState({});
  const [newProduct, setNewProduct] = useState({ name: '', rate: '', stock: '', image: '' });

  useEffect(() => {
    axios.get(`${API_BASE}/medicine`).then((response) => {
      if (Array.isArray(response.data)) {
        setMedicines(response.data);
        const initialStocksObj = response.data.reduce((acc, med) => {
          acc[med.id] = med.stock;
          return acc;
        }, {});
        setInitialStocks(initialStocksObj);
      } else {
        console.error("No valid medicine data found in the response");
      }
    })
      .catch((error) => {
        console.error("Error fetching data:", error.message);
      });
  }, []);

  const handleQuantityChange = (id, delta) => {
    const medicine = medicines.find((med) => med.id === id);
    const selectedCount = selectedCounts[id] || 0;

    if (medicine) {
      const updatedStock = medicine.stock - delta;
      const newSelectedCount = selectedCount + delta;

      if (updatedStock < 0 || newSelectedCount < 0) {
        alert('Cannot select more than available stock or less than zero');
        return;
      }

      setMedicines(prevMeds =>
        prevMeds.map(med => med.id === id ? { ...med, stock: updatedStock } : med)
      );
      setSelectedCounts(prev => ({ ...prev, [id]: newSelectedCount }));
    }
  };

  const handleAddToCart = (medicine) => {
    if (!isAuthenticated) {
      setShowAuthChoice(true);
      return;
    }

    const selectedCount = selectedCounts[medicine.id] || 0;
    if (selectedCount > 0) {
      axios.put(`${API_BASE}/medicine/${medicine.id}`, { ...medicine, stock: medicine.stock })
        .then(() => {
          addToCart({ ...medicine, quantity: selectedCount });
          setSelectedCounts(prev => ({ ...prev, [medicine.id]: 0 }));
        })
        .catch(error => console.error("Error updating stock:", error.message));
    } else {
      alert('Please select a quantity before adding to the cart');
    }
  };

  const handleGoToCartSummary = () => {
    if (!isAuthenticated) {
      setShowAuthChoice(true);
      return;
    }
    setMedicines(prevMeds =>
      prevMeds.map(med => ({ ...med, stock: initialStocks[med.id] }))
    );
    navigate('/cart-summary');
  };

  const handleNewProductChange = (e) => {
    const { name, value } = e.target;
    setNewProduct({ ...newProduct, [name]: value });
  };

  const handleAddNewProduct = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (newProduct.image.trim() === '') {
      alert('Image URL is required');
      return;
    }
    if (newProduct.stock < 0) {
      alert('Stock value must be non-negative');
      return;
    }

    axios.post(`${API_BASE}/medicine`, newProduct)
      .then((response) => {
        setMedicines([...medicines, response.data]);
        setNewProduct({ name: '', rate: '', stock: '', image: '' });
        setShowForm(false);
      })
      .catch(error => console.error("Error adding new product:", error.message));
  };

  const handleDeleteProduct = (id) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    axios.delete(`${API_BASE}/medicine/${id}`)
      .then(() => {
        setMedicines(prevMeds => prevMeds.filter(med => med.id !== id));
      })
      .catch(error => console.error("Error deleting product:", error.message));
  };

  const isAdmin = user && (user.name === 'Guna' || user.email === 'admin@medistock.com');

  return (
    <div className="inventory-page">
      <Navbar />

      {/* Main Content */}
      <main className="inventory-content">
        <div className="inventory-header">
          <h1>Medicine Inventory</h1>
          <p className="subtitle">High-quality pharmaceutical products at your fingertips</p>
        </div>

        <div className="cards-grid">
          {medicines.length > 0 ? (
            medicines.map(med => (
              <div key={med.id} className="medicine-card">
                <div className="card-image-wrapper">
                  <img src={med.image} alt={med.name} />
                </div>
                <div className="card-body">
                  <h3 className="card-title">{med.name}</h3>
                  <div className="card-info">
                    <span className="card-rate">₹{med.rate}</span>
                    <span className={`card-stock ${(med.stock ?? 0) === 0 ? 'out-of-stock' : ''}`}>
                      {med.stock != null && med.stock > 0 ? `${med.stock} in stock` : 'Out of Stock'}
                    </span>
                  </div>
                  <div className="card-selection">
                    <span>Qty: {selectedCounts[med.id] || 0}</span>
                    <span className="card-total">Total: ₹{selectedCounts[med.id] ? selectedCounts[med.id] * med.rate : 0}</span>
                  </div>
                  <div className="quantity-controls">
                    <button onClick={() => handleQuantityChange(med.id, -1)} className="qty-btn minus" disabled={!selectedCounts[med.id]}>−</button>
                    <button onClick={() => handleQuantityChange(med.id, 1)} className="qty-btn plus" disabled={(med.stock ?? 0) === 0}>+</button>
                  </div>
                  <div className="card-actions">
                    <button onClick={() => handleAddToCart(med)} className="btn btn-add-cart">
                      Add to Cart
                    </button>
                    {isAdmin && (
                      <button onClick={() => handleDeleteProduct(med.id)} className="btn btn-delete">
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-msg">No medicines available. Please check back later.</p>
          )}
        </div>

        {/* Admin Add Medicine FAB */}
        {isAdmin && (
          <button className="fab-add" onClick={() => setShowForm(!showForm)} title="Add New Medicine">
            {showForm ? '✕' : '＋'}
          </button>
        )}

        {showForm && isAdmin && (
          <div className="add-product-overlay">
            <form onSubmit={handleAddNewProduct} className="add-product-form">
              <h3>Add New Medicine</h3>
              <div className="form-group">
                <input type="text" name="name" className="form-input" value={newProduct.name} onChange={handleNewProductChange} placeholder="Medicine Name" required />
              </div>
              <div className="form-group">
                <input type="number" name="rate" className="form-input" value={newProduct.rate} onChange={handleNewProductChange} placeholder="Rate (₹)" required />
              </div>
              <div className="form-group">
                <input type="number" name="stock" className="form-input" value={newProduct.stock} onChange={handleNewProductChange} placeholder="Stock Quantity" required />
              </div>
              <div className="form-group">
                <input type="text" name="image" className="form-input" value={newProduct.image} onChange={handleNewProductChange} placeholder="Image URL" required />
              </div>
              <button type="submit" className="btn btn-submit">Add Product</button>
            </form>
          </div>
        )}
      </main>

      {/* Floating Cart Button */}
      <button onClick={handleGoToCartSummary} className="floating-cart-btn">
        🛒 View Cart
      </button>

      {/* Auth Choice Overlay (Amazon-style ask) */}
      {showAuthChoice && (
        <div className="auth-choice-overlay">
          <div className="auth-choice-modal">
            <button className="auth-close" onClick={() => setShowAuthChoice(false)}>✕</button>
            <div className="auth-icon">🔐</div>
            <h2>Almost There!</h2>
            <p>To provide you with the best experience and track your health orders, please sign in or create a new account.</p>

            <div className="auth-actions-vertical">
              <button
                className="btn btn-auth-primary"
                onClick={() => navigate('/login', { state: { initialMode: 'login' } })}
              >
                Sign In to My Account
              </button>
              <button
                className="btn btn-auth-secondary"
                onClick={() => navigate('/login', { state: { initialMode: 'register' } })}
              >
                Create New Account
              </button>
            </div>

            <button className="auth-guest-link" onClick={() => setShowAuthChoice(false)}>
              Continue as Guest (Browse Only)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
