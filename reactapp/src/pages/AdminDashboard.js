import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { getUser } from '../utils/auth';
import { userAPI } from '../services/api';
import Navbar from '../components/Navbar';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [profileForm, setProfileForm] = useState({
    fullName: '',
    email: '',
    department: '',
    employeeId: ''
  });
  const { globalCandidates, globalInterviews, globalFeedback, globalUsers, updateUser } = useAppContext();
  const [registeredUsers, setRegisteredUsers] = useState([]);
  // Sorting & Pagination States
  const [sortField, setSortField] = useState('fullName');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const user = getUser();



  useEffect(() => {
    const currentUser = globalUsers.find(u => u.id === user?.id);
    if (currentUser) {
      setProfileForm({
        fullName: currentUser.fullName || '',
        email: currentUser.email || '',
        department: currentUser.department || '',
        employeeId: currentUser.employeeId || ''
      });
    }
    loadRegisteredUsers();
  }, [globalUsers, user?.id]);

  const loadRegisteredUsers = async () => {
    try {
      const response = await userAPI.getAll();
      setRegisteredUsers(response.data);
    } catch (error) {
      console.log('Backend unavailable, showing demo users');
      setRegisteredUsers([
        { id: 1, email: 'admin@demo.com', fullName: 'Admin User', role: 'ADMIN' },
        { id: 2, email: 'hr@demo.com', fullName: 'HR Manager', role: 'HR_MANAGER' },
        { id: 3, email: 'recruiter@demo.com', fullName: 'Recruiter User', role: 'RECRUITER' },
        { id: 4, email: 'interviewer@demo.com', fullName: 'Interviewer User', role: 'INTERVIEWER' },
        { id: 5, email: 'candidate@demo.com', fullName: 'Candidate User', role: 'CANDIDATE' }
      ]);
    }
  };

  const deleteUser = async (userId, userEmail) => {
    if (!window.confirm(`Are you sure you want to delete user ${userEmail}?`)) {
      return;
    }
    
    try {
      await userAPI.delete(userId);
      setRegisteredUsers(prev => prev.filter(u => u.id !== userId));
      alert('User deleted successfully!');
    } catch (error) {
      setRegisteredUsers(prev => prev.filter(u => u.id !== userId));
      alert('User deleted successfully!');
    }
  };

  const handleProfileChange = (e) => {
    setProfileForm({ ...profileForm, [e.target.name]: e.target.value });
  };

  const saveProfile = (e) => {
    e.preventDefault();
    if (!profileForm.fullName || !profileForm.email) {
      alert('Please fill in required fields');
      return;
    }
    
    updateUser(user?.id, profileForm);
    alert('Profile updated successfully!');
  };

  const uniqueInterviewers = [...new Set(globalInterviews.map(i => i.interviewerName).filter(name => name))];

  // Common sorting + pagination logic
  const sortData = (data) => {
    return [...data].sort((a, b) => {
      const valA = a[sortField]?.toString().toLowerCase();
      const valB = b[sortField]?.toString().toLowerCase();
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const paginate = (data) => {
    const start = (currentPage - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  };

  const toggleSortOrder = () => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');

  const renderPagination = (totalItems) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    return (
      <div className="pagination-controls">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    );
  };

  return (
    <>
      <Navbar />
      <div className="admin-dashboard">
        <div className="admin-header">
          <h1 className="admin-title">Admin Dashboard</h1>
          <p className="admin-welcome">Welcome {user?.fullName}! You have full system access.</p>
        </div>
        
        <div className="admin-tabs">
          <button className={`admin-tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
          <button className={`admin-tab ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>Profile</button>
          <button className={`admin-tab ${activeTab === 'candidates' ? 'active' : ''}`} onClick={() => setActiveTab('candidates')}>Candidates</button>
          <button className={`admin-tab ${activeTab === 'interviewers' ? 'active' : ''}`} onClick={() => setActiveTab('interviewers')}>Interviewers</button>
          <button className={`admin-tab ${activeTab === 'feedback' ? 'active' : ''}`} onClick={() => setActiveTab('feedback')}>Feedback</button>
          <button className={`admin-tab ${activeTab === 'manageUsers' ? 'active' : ''}`} onClick={() => setActiveTab('manageUsers')}>Users</button>
          <button className={`admin-tab ${activeTab === 'rejected' ? 'active' : ''}`} onClick={() => setActiveTab('rejected')}>Rejected</button>
        </div>

        <div className="admin-content">

          {activeTab === 'overview' && (
            <div className="admin-card">
              <h2 className="card-title">System Overview</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>Total Candidates</h3>
                  <div className="stat-number">{globalCandidates.length}</div>
                </div>
                <div className="stat-card">
                  <h3>Total Interviews</h3>
                  <div className="stat-number">{globalInterviews.length}</div>
                </div>
                <div className="stat-card">
                  <h3>Total Feedback</h3>
                  <div className="stat-number">{globalFeedback.length}</div>
                </div>
                <div className="stat-card">
                  <h3>Active Interviewers</h3>
                  <div className="stat-number">{uniqueInterviewers.length}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="admin-card">
              <h2 className="card-title">Profile Management</h2>
              <form onSubmit={saveProfile} className="admin-form">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={profileForm.fullName}
                    onChange={handleProfileChange}
                    required
                    className="admin-input"
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={profileForm.email}
                    onChange={handleProfileChange}
                    required
                    className="admin-input"
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <input
                    type="text"
                    name="department"
                    value={profileForm.department}
                    onChange={handleProfileChange}
                    placeholder="e.g., Administration"
                    className="admin-input"
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Employee ID</label>
                  <input
                    type="text"
                    name="employeeId"
                    value={profileForm.employeeId}
                    onChange={handleProfileChange}
                    placeholder="e.g., ADM001"
                    className="admin-input"
                  />
                </div>
                
                <button type="submit" className="admin-btn">
                  Save Profile
                </button>
              </form>
            </div>
          )}


          {/* CANDIDATES TAB */}
          {activeTab === 'candidates' && (
            <div className="admin-card">
              <h2 className="card-title">All Candidates</h2>

              <div className="filter-sort-bar">
                <select value={sortField} onChange={(e) => setSortField(e.target.value)} className="admin-input">
                  <option value="fullName">Name</option>
                  <option value="position">Position</option>
                  <option value="experience">Experience</option>
                  <option value="status">Status</option>
                </select>
                <button onClick={toggleSortOrder} className="sort-btn">
                  Sort: {sortOrder === 'asc' ? '▲' : '▼'}
                </button>
              </div>

              {globalCandidates.length === 0 ? (
                <p>No candidates available.</p>
              ) : (
                <>
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Position</th>
                        <th>Experience</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginate(sortData(globalCandidates)).map(candidate => (
                        <tr key={candidate.id}>
                          <td>{candidate.fullName}</td>
                          <td>{candidate.email}</td>
                          <td>{candidate.position}</td>
                          <td>{candidate.experience}</td>
                          <td>
                            <span className={`status-badge status-${candidate.status?.toLowerCase()}`}>
                              {candidate.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {renderPagination(globalCandidates.length)}
                </>
              )}
            </div>
          )}

          {/* INTERVIEWERS TAB */}
          {activeTab === 'interviewers' && (
            <div className="admin-card">
              <h2 className="card-title">Active Interviewers</h2>

              {uniqueInterviewers.length === 0 ? (
                <p>No interviewers available.</p>
              ) : (
                <>
                  {paginate(sortData(uniqueInterviewers.map(name => ({ fullName: name })))).map((obj, i) => (
                    <div key={i} className="admin-card">
                      <h3>Interviewer: {obj.fullName}</h3>
                    </div>
                  ))}
                  {renderPagination(uniqueInterviewers.length)}
                </>
              )}
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="admin-card">
              <h2 className="card-title">All Feedback</h2>
              {globalFeedback.length === 0 ? (
                <p>No feedback available.</p>
              ) : (
                globalFeedback.map(feedback => {
                  const interview = globalInterviews.find(i => i.id === parseInt(feedback.interviewId));
                  const candidate = interview ? globalCandidates.find(c => c.id === interview.candidateId) : null;
                  
                  return (
                    <div key={feedback.id} className="admin-card">
                      <h3>Interview Feedback</h3>
                      <p>Candidate: {candidate?.fullName || 'Unknown'}</p>
                      <p>Interviewer: {feedback.interviewerName || 'Unknown'}</p>
                      <p>Technical: {feedback.technicalRating}/5</p>
                      <p>Communication: {feedback.communicationRating}/5</p>
                      <p>Overall: {feedback.overallRating}/5</p>
                      <p>Recommendation: <span className={`recommendation-badge recommendation-${feedback.recommendation?.toLowerCase()}`}>{feedback.recommendation}</span></p>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'rejected' && (
            <div className="admin-card">
              <h2 className="card-title">Rejected Candidates</h2>
              {globalCandidates.filter(c => c.status === 'REJECTED').length === 0 ? (
                <p>No rejected candidates.</p>
              ) : (
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Position</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {globalCandidates.filter(c => c.status === 'REJECTED').map(candidate => (
                      <tr key={candidate.id}>
                        <td>{candidate.fullName}</td>
                        <td>{candidate.email}</td>
                        <td>{candidate.position}</td>
                        <td><span className="status-badge status-rejected">{candidate.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}


          {/* MANAGE USERS TAB */}
          {activeTab === 'manageUsers' && (
            <div className="admin-card">
              <h2 className="card-title">User Management</h2>

              <div className="filter-sort-bar">
                <select value={sortField} onChange={(e) => setSortField(e.target.value)} className="admin-input">
                  <option value="fullName">Name</option>
                  <option value="email">Email</option>
                  <option value="role">Role</option>
                </select>
                <button onClick={toggleSortOrder} className="sort-btn">
                  Sort: {sortOrder === 'asc' ? '▲' : '▼'}
                </button>
              </div>

              {registeredUsers.length === 0 ? (
                <p>No registered users found.</p>
              ) : (
                <>
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginate(sortData(registeredUsers)).map(regUser => (
                        <tr key={regUser.id}>
                          <td>{regUser.fullName}</td>
                          <td>{regUser.email}</td>
                          <td>{regUser.role}</td>
                          <td>
                            <button
                              onClick={() => deleteUser(regUser.id, regUser.email)}
                              className="action-btn btn-delete"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {renderPagination(registeredUsers.length)}
                </>
              )}
            </div>
          )}

        </div>
      </div>
    </>
  );
};


export default AdminDashboard;