import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './Login.css';

const Login = () => {
  const location = useLocation();
  const [isRegister, setIsRegister] = useState(location.state?.initialMode === 'register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isRegister) {
      // Registration
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!email.trim()) {
        setError('Please enter an email address.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      const result = register(name.trim(), email.trim(), password);
      if (result.success) {
        navigate('/inventory');
      } else {
        setError(result.message);
      }
    } else {
      // Login
      if (!email.trim() || !password) {
        setError('Please enter your email and password.');
        return;
      }
      const result = login(email.trim(), password);
      if (result.success) {
        navigate('/inventory');
      } else {
        setError(result.message);
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <Link to="/" className="login-brand">💊 MediStock</Link>
        <h2 className="login-title">{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
        <p className="login-subtitle">
          {isRegister ? 'Sign up to start ordering medicines' : 'Sign in to your account'}
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="login-input"
            />
          )}
          <input
            type="text"
            placeholder={isRegister ? 'Email Address' : 'Username or Email'}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="login-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
          />

          <button type="submit" className="login-button">
            {isRegister ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        <div className="toggle-register-login">
          {isRegister ? (
            <p>
              Already have an account?{' '}
              <span onClick={() => { setIsRegister(false); setError(''); }} className="toggle-link">
                Sign In
              </span>
            </p>
          ) : (
            <p>
              New to MediStock?{' '}
              <span onClick={() => { setIsRegister(true); setError(''); }} className="toggle-link">
                Create Account
              </span>
            </p>
          )}
        </div>

        <div className="login-demo-hint">
          <p>Demo: <strong>Guna</strong> / <strong>Guna123?</strong></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
