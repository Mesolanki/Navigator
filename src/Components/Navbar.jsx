import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h2>MyProject</h2>
        </Link>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to="/" className="nav-item">Home</NavLink>
        </li>
        <li>
          <NavLink to="/dashboard" className="nav-item">Dashboard</NavLink>
        </li>
      </ul>

      <div className="nav-auth">
        {user ? (
          <>
            <span className="user-email">{user.email}</span>
            <button className="btn-logout" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="nav-item">Login</NavLink>
            <NavLink to="/signup" className="btn-signup">Sign Up</NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;  