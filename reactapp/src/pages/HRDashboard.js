import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { getUser } from '../utils/auth';
import Navbar from '../components/Navbar';
import '../styles/AdminDashboard.css';
import '../styles/HRDashboard.css';

const HRDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [profileForm, setProfileForm] = useState({
    fullName: '',
    email: '',
    department: '',
    employeeId: ''
  });
  const { globalCandidates, globalInterviews, globalFeedback, globalUsers, updateUser, rejectCandidate } = useAppContext();
  const user = getUser();

  // Sorting, Filtering, Searching, Pagination
  const [sortField, setSortField] = useState('fullName');
  const [sortOrder, setSortOrder] = useState('asc');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [interviewerPage, setInterviewerPage] = useState(1);
  const [feedbackPage, setFeedbackPage] = useState(1);
  const [rejectPage, setRejectPage] = useState(1);


  const tabStyle = (tab) => ({
    padding: '0.75rem 1.5rem',
    border: '2px solid #007bff',
    backgroundColor: activeTab === tab ? '#007bff' : 'white',
    color: activeTab === tab ? 'white' : '#007bff',
    cursor: 'pointer',
    borderRadius: '25px',
    margin: '0 0.5rem 0.5rem 0',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    boxShadow: activeTab === tab ? '0 4px 8px rgba(0,123,255,0.3)' : '0 2px 4px rgba(0,0,0,0.1)',
    transform: activeTab === tab ? 'translateY(-2px)' : 'none'
  });

  const cardStyle = {
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '1rem',
    backgroundColor: 'white'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    marginBottom: '1rem'
  };
  // Sorting
  const sortData = (data) => {
    return [...data].sort((a, b) => {
      const valA = a[sortField]?.toString().toLowerCase() || '';
      const valB = b[sortField]?.toString().toLowerCase() || '';
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  };

  // Pagination
  const paginate = (data, page, perPage) => {
    const start = (page - 1) * perPage;
    return data.slice(start, start + perPage);
  };

  // Toggle ascending/descending
  const toggleSortOrder = () => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');

  // Pagination Controls
  const renderPagination = (totalItems, page, setPage, perPage) => {
    const totalPages = Math.ceil(totalItems / perPage);
    if (totalPages <= 1) return null;

    return (
      <div className="pagination-controls">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`page-btn ${page === i + 1 ? 'active' : ''}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    );
  };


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
  }, [globalUsers, user?.id]);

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

  return (
    <>
      <Navbar />
      <div className="admin-dashboard">
        <div className="admin-header">
          <h1 className="admin-title">HR Manager Dashboard</h1>
          <p className="admin-welcome">Welcome {user?.fullName}! Manage interviews and oversee recruitment process.</p>
        </div>

        <div className="admin-tabs">
          <button className={`admin-tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
          <button className={`admin-tab ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>Profile</button>
          <button className={`admin-tab ${activeTab === 'candidates' ? 'active' : ''}`} onClick={() => setActiveTab('candidates')}>View Candidates</button>
          <button className={`admin-tab ${activeTab === 'interviewers' ? 'active' : ''}`} onClick={() => setActiveTab('interviewers')}>View Interviewers</button>
          <button className={`admin-tab ${activeTab === 'feedback' ? 'active' : ''}`} onClick={() => setActiveTab('feedback')}>View Feedback</button>
          <button className={`admin-tab ${activeTab === 'reject' ? 'active' : ''}`} onClick={() => setActiveTab('reject')}>Reject Candidates</button>
        </div>

        <div className="admin-content">

          {/* Overview */}
          {activeTab === 'overview' && (
            <div className="admin-card">
              <h2 className="card-title">Overview</h2>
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
          {/* Profile */}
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
                    placeholder="e.g., Human Resources"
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
                    placeholder="e.g., HR001"
                    className="admin-input"
                  />
                 </div>
                <button type="submit" className="admin-btn">Save Profile</button>
              </form>
            </div>
          )}

          {/* Candidates */}
          {activeTab === 'candidates' && (
            <div className="admin-card">
              <h2 className="card-title">Candidates</h2>

              <div className="filter-sort-bar">
                <input
                  type="text"
                  placeholder="Search candidates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="admin-input"
                  style={{ width: '250px' }}
                />

                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="admin-input">
                  <option value="ALL">All Status</option>
                  <option value="HIRED">Hired</option>
                  <option value="REJECTED">Rejected</option>
                </select>

                <select value={sortField} onChange={(e) => setSortField(e.target.value)} className="admin-input">
                  <option value="fullName">Name</option>
                  <option value="position">Position</option>
                  <option value="experience">Experience</option>
                </select>

                <button onClick={toggleSortOrder} className="sort-btn">
                  Sort: {sortOrder === 'asc' ? '▲' : '▼'}
                </button>
              </div>

              {(() => {
                let filtered = globalCandidates;

                if (filterStatus !== 'ALL') {
                  filtered = filtered.filter(c => c.status === filterStatus);
                }

                if (searchTerm.trim()) {
                  filtered = filtered.filter(c =>
                    c.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    c.position?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    c.email?.toLowerCase().includes(searchTerm.toLowerCase())
                  );
                }

                const sorted = sortData(filtered);
                const paginated = paginate(sorted, currentPage, itemsPerPage);

                return filtered.length === 0 ? (
                  <p>No matching candidates found.</p>
                ) : (
                  <>
                    {paginated.map(candidate => (
                      <div key={candidate.id} className="admin-card">
                        <h3>{candidate.fullName}</h3>
                        <p>Email: {candidate.email}</p>
                        <p>Position: {candidate.position}</p>
                        <p>Experience: {candidate.experience}</p>
                        <p>Skills: {candidate.skills}</p>
                        <p>Status: {candidate.status}</p>
                      </div>
                    ))}
                    {renderPagination(filtered.length, currentPage, setCurrentPage, itemsPerPage)}
                  </>
                );
              })()}
            </div>
          )}


          {/* Interviewers */}
          {activeTab === 'interviewers' && (
            <div className="admin-card">
              <h2 className="card-title">Interviewers</h2>

              <input
                type="text"
                placeholder="Search interviewers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="admin-input"
                style={{ width: '250px', marginBottom: '1rem' }}
              />

              {(() => {
                const filtered = uniqueInterviewers.filter(name =>
                  name?.toLowerCase().includes(searchTerm.toLowerCase())
                );

                const paginated = paginate(filtered, interviewerPage, itemsPerPage);

                return filtered.length === 0 ? (
                  <p>No interviewers found.</p>
                ) : (
                  <>
                    {paginated.map((name, index) => (
                      <div key={index} className="admin-card">
                        <h3>Interviewer : {name}</h3>
                      </div>
                    ))}
                    {renderPagination(filtered.length, interviewerPage, setInterviewerPage, itemsPerPage)}
                  </>
                );
              })()}
            </div>
          )}


          {/* Feedback */}
          {activeTab === 'feedback' && (
            <div className="admin-card">
              <h2 className="card-title">Feedback</h2>
              {globalFeedback.length === 0 ? (
                <p>No feedback available.</p>
              ) : (
                <>
                  {globalFeedback
                    .slice((feedbackPage - 1) * itemsPerPage, feedbackPage * itemsPerPage)
                    .map(feedback => {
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
                          <p>Submitted: {new Date(feedback.submittedAt).toLocaleDateString()}</p>
                        </div>
                      );
                    })}
                  <div className="pagination-controls">
                    <button
                      onClick={() => setFeedbackPage(prev => Math.max(prev - 1, 1))}
                      disabled={feedbackPage === 1}
                      className="pagination-btn"
                    >
                      Prev
                    </button>
                    <span className="pagination-info">
                      Page {feedbackPage} of {Math.ceil(globalFeedback.length / itemsPerPage)}
                    </span>
                    <button
                      onClick={() => setFeedbackPage(prev => Math.min(prev + 1, Math.ceil(globalFeedback.length / itemsPerPage)))}
                      disabled={feedbackPage === Math.ceil(globalFeedback.length / itemsPerPage)}
                      className="pagination-btn"
                    >
                      Next
                    </button>
                  </div>
                </>
              )}
            </div>
          )}



          {/* Reject Candidates */}
          {activeTab === 'reject' && (
            <div className="admin-card">
              <h2 className="card-title">Reject Candidates</h2>
              {globalCandidates.filter(c => c.status !== 'REJECTED').length === 0 ? (
                <p>No candidates available to reject.</p>
              ) : (
                <>
                  {globalCandidates
                    .filter(c => c.status !== 'REJECTED')
                    .slice((rejectPage - 1) * itemsPerPage, rejectPage * itemsPerPage)
                    .map(candidate => (
                      <div key={candidate.id} className="admin-card">
                        <h3>{candidate.fullName}</h3>
                        <p>Email: {candidate.email}</p>
                        <p>Position: {candidate.position}</p>
                        <p>Experience: {candidate.experience}</p>
                        <p>Skills: {candidate.skills}</p>
                        <p>Status: {candidate.status}</p>
                        <button
                          className="action-btn btn-delete"
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to reject ${candidate.fullName}?`)) {
                              rejectCandidate(candidate.id);
                              alert('Candidate rejected successfully!');
                            }
                          }}
                        >
                          Reject
                        </button>
                      </div>
                    ))}
                  <div className="pagination-controls">
                    <button
                      onClick={() => setRejectPage(prev => Math.max(prev - 1, 1))}
                      disabled={rejectPage === 1}
                      className="pagination-btn"
                    >
                      Prev
                    </button>
                    <span className="pagination-info">
                      Page {rejectPage} of {Math.ceil(globalCandidates.filter(c => c.status !== 'REJECTED').length / itemsPerPage)}
                    </span>
                    <button
                      onClick={() => setRejectPage(prev => Math.min(prev + 1, Math.ceil(globalCandidates.filter(c => c.status !== 'REJECTED').length / itemsPerPage)))}
                      disabled={rejectPage === Math.ceil(globalCandidates.filter(c => c.status !== 'REJECTED').length / itemsPerPage)}
                      className="pagination-btn"
                    >
                      Next
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default HRDashboard;