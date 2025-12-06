import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logout, getUser } from '../utils/auth';
import '../styles/Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <nav className="navbar">
      <div>
        <span className="navbar-brand">
          Interview Scheduler
        </span>
      </div>
      <div className="navbar-nav">
        <div className="navbar-user">
          <div className="user-info">
            <span className="user-name">Welcome, {user?.fullName || user?.email}</span>
            <span className="user-role">{user?.role?.replace('_', ' ')}</span>
          </div>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;