import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>💊 Medicine Reminder</h1>
        <p>Never miss your medications again</p>
        <p className="home-subtitle">
          Track, manage, and remember your daily medicines with ease
        </p>
        <div className="home-buttons">
          <Link to="/register" className="btn btn-primary">
            Get Started
          </Link>
          <Link to="/login" className="btn btn-secondary">
            Login
          </Link>
        </div>
        <div className="features">
          <div className="feature-card">
            <h3>📅 Easy Scheduling</h3>
            <p>Set reminders for your medicines</p>
          </div>
          <div className="feature-card">
            <h3>📊 Track Progress</h3>
            <p>Monitor your daily medication intake</p>
          </div>
          <div className="feature-card">
            <h3>🔔 Smart Reminders</h3>
            <p>Get notified at the right time</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
