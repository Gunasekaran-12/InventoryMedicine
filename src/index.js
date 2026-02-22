import React from 'react';
import ReactDOM from 'react-dom';
import { AuthProvider } from './components/AuthContext';
import { CartProvider } from './components/CartContext';
import App from './App';
import './index.css';

ReactDOM.render(
  <AuthProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </AuthProvider>,
  document.getElementById('root')
);
