import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { mockAuthAPI } from '../services/mockApi';
import { setToken, setUser } from '../utils/auth';
import '../styles/Login.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      console.log('Login attempt with:', formData);
      const response = await authAPI.login(formData);
      console.log('Login response:', response);
      setToken(response.data.token);
      setUser(response.data.user);
      
      // Navigate based on user role
      const userRole = response.data.user.role;
      switch(userRole) {
        case 'ADMIN':
          navigate('/admin-dashboard');
          break;
        case 'HR_MANAGER':
          navigate('/hr-dashboard');
          break;
        case 'RECRUITER':
          navigate('/recruiter-dashboard');
          break;
        case 'INTERVIEWER':
          navigate('/interviewer-dashboard');
          break;
        case 'CANDIDATE':
          navigate('/candidate-dashboard');
          break;
        default:
          navigate('/dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError(error.response?.data?.error || error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <div className="login-header">
          <h2 className="login-title">Welcome Back</h2>
          <p className="login-subtitle">Sign in to your Interview Scheduler account</p>
        </div>
        
        {error && (
          <div className="login-error">
            {error}
          </div>
        )}

        <div className="login-form-group">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="login-input"
          />
        </div>

        <div className="login-form-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="login-input"
          />
        </div>

        <button type="submit" disabled={loading} className="login-btn">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <div className="login-footer">
          <p>Don't have an account? <Link to="/register" className="login-link">Create one here</Link></p>
        </div>


      </form>
    </div>
  );
};

export default Login;