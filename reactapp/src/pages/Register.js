import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import '../styles/Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'CANDIDATE',
    department: '',
    employeeId: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => {
    return email.includes('@') && email.includes('.') && email.indexOf('@') < email.lastIndexOf('.');
  };

  const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    return password.length >= 6 && hasUpperCase && hasNumber && hasSpecialChar;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Frontend validation
    if (!validateEmail(formData.email)) {
      setError('Invalid email format. Email must contain @ and .');
      setLoading(false);
      return;
    }

    if (!validatePassword(formData.password)) {
      setError('Password must contain at least one capital letter, one number, and one special character');
      setLoading(false);
      return;
    }

    try {
      await authAPI.register(formData);
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (error) {
      setError(error.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <div className="register-header">
          <h2 className="register-title">Create Account</h2>
          <p className="register-subtitle">Join the Interview Scheduler platform</p>
        </div>
        
        {error && (
          <div className="register-error">
            {error}
          </div>
        )}

        <div className="register-form-grid">
          <div className="register-form-group">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="register-input"
            />
          </div>

          <div className="register-form-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="register-input"
            />
          </div>
        </div>

        <div className="register-form-group">
          <input
            type="password"
            name="password"
            placeholder="Password (1 capital, 1 number, 1 special char)"
            value={formData.password}
            onChange={handleChange}
            required
            className="register-input"
          />
        </div>

        <div className="register-form-group">
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="register-select"
          >
            <option value="CANDIDATE">Candidate</option>
            <option value="INTERVIEWER">Interviewer</option>
            <option value="RECRUITER">Recruiter</option>
            <option value="HR_MANAGER">HR Manager</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>

        <button type="submit" disabled={loading} className="register-btn">
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>

        <div className="register-footer">
          <p>Already have an account? <Link to="/login" className="register-link">Sign in here</Link></p>
        </div>
      </form>
    </div>
  );
};

export default Register;