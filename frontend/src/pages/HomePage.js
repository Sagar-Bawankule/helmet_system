import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/HomePage.css';

function HomePage({ isLoggedIn, user }) {
  return (
    <div className="homepage">
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="logo-icon">🪖</div>
          <h1>Smart Helmet</h1>
        </div>
        <div className="navbar-links">
          {isLoggedIn ? (
            <>
              <span className="user-greeting">Welcome, <strong>{user?.name}</strong></span>
              <Link to="/dashboard" className="nav-link nav-link-primary">Dashboard</Link>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link nav-link-primary">Register</Link>
            </>
          )}
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">Advanced Helmet Monitoring System</div>
          <h1>Real-time Smart Helmet Monitoring</h1>
          <p className="hero-subtitle">Experience cutting-edge sensor technology with live data tracking for optimal helmet safety and health monitoring</p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌡️</div>
              <h3>Temperature</h3>
              <p>Real-time thermal monitoring with precision sensing</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💨</div>
              <h3>Air Quality</h3>
              <p>MQ2 Gas and MQ4 Methane detection</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">❤️</div>
              <h3>Heart Rate</h3>
              <p>Live pulse monitoring and vital stats</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💧</div>
              <h3>Humidity</h3>
              <p>Environmental condition tracking</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📡</div>
              <h3>Live Updates</h3>
              <p>Auto-refresh every 5 seconds</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Security</h3>
              <p>JWT encrypted authentication</p>
            </div>
          </div>

          {!isLoggedIn && (
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary">Get Started</Link>
              <Link to="/login" className="btn btn-secondary">Sign In</Link>
            </div>
          )}
          {isLoggedIn && (
            <Link to="/dashboard" className="btn btn-primary btn-lg">Go to Dashboard</Link>
          )}
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-box">
            <h4>5</h4>
            <p>Sensor Types</p>
          </div>
          <div className="stat-box">
            <h4>Real-time</h4>
            <p>Data Updates</p>
          </div>
          <div className="stat-box">
            <h4>Secure</h4>
            <p>Authentication</p>
          </div>
          <div className="stat-box">
            <h4>24/7</h4>
            <p>Monitoring</p>
          </div>
        </div>
      </section>

      <footer className="homepage-footer">
        <p>&copy; 2024 Smart Helmet Dashboard. Advanced sensor monitoring technology.</p>
      </footer>
    </div>
  );
}

export default HomePage;
