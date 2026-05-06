import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  const isActive = (path) => location.pathname === path;

  // Don't show sidebar on public pages when not logged in
  const isPublicPage = ['/', '/login', '/register'].includes(location.pathname);
  if (!user && isPublicPage) {
    return (
      <nav className="topbar">
        <div className="topbar-container">
          <Link to="/" className="topbar-logo">
            <span className="logo-icon">💊</span>
            <span className="logo-text">MedicineReminder</span>
          </Link>
          <div className="topbar-menu">
            <Link to="/login" className="topbar-link">Login</Link>
            <Link to="/register" className="btn btn-primary btn-small">Get Started</Link>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-header">
        <Link to="/dashboard" className="sidebar-logo">
          <span className="logo-icon">💊</span>
          <span className="logo-text">MedicineReminder</span>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav">
        <div className="nav-section">
          <span className="nav-section-label">MAIN</span>
          <Link
            to="/dashboard"
            className={`sidebar-link ${isActive('/dashboard') ? 'sidebar-link--active' : ''}`}
          >
            <span className="link-icon">📊</span>
            <span className="link-text">Dashboard</span>
          </Link>
          <Link
            to="/medicines"
            className={`sidebar-link ${isActive('/medicines') ? 'sidebar-link--active' : ''}`}
          >
            <span className="link-icon">💊</span>
            <span className="link-text">Medicines</span>
          </Link>
          <Link
            to="/add-medicine"
            className={`sidebar-link ${isActive('/add-medicine') ? 'sidebar-link--active' : ''}`}
          >
            <span className="link-icon">➕</span>
            <span className="link-text">Add Medicine</span>
          </Link>
          <Link
            to="/tracking"
            className={`sidebar-link ${isActive('/tracking') ? 'sidebar-link--active' : ''}`}
          >
            <span className="link-icon">📈</span>
            <span className="link-text">Tracking</span>
          </Link>
        </div>

        <div className="nav-section">
          <span className="nav-section-label">ACCOUNT</span>
          <Link
            to="/profile"
            className={`sidebar-link ${isActive('/profile') ? 'sidebar-link--active' : ''}`}
          >
            <span className="link-icon">👤</span>
            <span className="link-text">{user?.name || 'Profile'}</span>
          </Link>
        </div>
      </nav>

      {/* Footer / Logout */}
      <div className="sidebar-footer">
        <button onClick={handleLogout} className="sidebar-logout">
          <span className="link-icon">🚪</span>
          <span className="link-text">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Navbar;
