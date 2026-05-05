import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../apiClient';
import '../styles/Dashboard.css';

function Dashboard({ user, onLogout }) {
  const [sensorData, setSensorData] = useState({
    temperature: 0,
    humidity: 0,
    mq2Gas: 0,
    mq4Methane: 0,
    pulse: 0
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSensorData();
    // Refresh sensor data every 5 seconds
    const interval = setInterval(fetchSensorData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchSensorData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await apiClient.get('/api/sensors/latest', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setSensorData(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching sensor data:', err);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const handleLiveMonitoring = () => {
    window.open('http://192.168.1.4/', '_blank');
  };

  return (
    <div className="dashboard">
      <nav className="dashboard-navbar">
        <h1>🪖 Smart Helmet Dashboard</h1>
        <div className="navbar-right">
          <span className="user-info">👤 {user?.name}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <div className="header-left">
            <h2>Real-time Sensor Monitoring</h2>
            <p className="header-subtitle">Live helmet sensor data and status</p>
          </div>
          <div className="header-right">
            <button onClick={fetchSensorData} className="refresh-btn" title="Refresh sensor data">
              <span className="refresh-icon">⟳</span> Refresh
            </button>
            <button onClick={handleLiveMonitoring} className="live-monitoring-btn">
              📡 Live ESP32
            </button>
          </div>
        </div>

        {loading ? (
          <p className="loading">Loading sensor data...</p>
        ) : (
          <div className="sensor-grid">
            <div className="sensor-card temperature">
              <div className="sensor-icon">🌡️</div>
              <div className="sensor-label">Temperature</div>
              <div className="sensor-value">{sensorData.temperature?.toFixed(1) || 'N/A'}°C</div>
              <div className="sensor-status">Optimal</div>
            </div>

            <div className="sensor-card humidity">
              <div className="sensor-icon">💧</div>
              <div className="sensor-label">Humidity</div>
              <div className="sensor-value">{sensorData.humidity?.toFixed(1) || 'N/A'}%</div>
              <div className="sensor-status">Normal</div>
            </div>

            <div className="sensor-card mq2">
              <div className="sensor-icon">💨</div>
              <div className="sensor-label">MQ2 Gas</div>
              <div className="sensor-value">{sensorData.mq2Gas?.toFixed(0) || 'N/A'}</div>
              <div className="sensor-status">Safe</div>
            </div>

            <div className="sensor-card mq4">
              <div className="sensor-icon">🔬</div>
              <div className="sensor-label">MQ4 Methane</div>
              <div className="sensor-value">{sensorData.mq4Methane?.toFixed(0) || 'N/A'}</div>
              <div className="sensor-status">Safe</div>
            </div>

            <div className="sensor-card pulse">
              <div className="sensor-icon">❤️</div>
              <div className="sensor-label">Heart Rate</div>
              <div className="sensor-value">{sensorData.pulse?.toFixed(0) || 'N/A'} BPM</div>
              <div className="sensor-status">Stable</div>
            </div>
          </div>
        )}

        <div className="dashboard-footer">
          <div className="footer-content">
            <span className="last-updated">Last updated: {new Date(sensorData.timestamp).toLocaleString()}</span>
            <span className="status-indicator"><span className="indicator-dot"></span> Live</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
