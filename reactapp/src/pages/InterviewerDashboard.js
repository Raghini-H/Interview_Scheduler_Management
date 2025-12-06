import React, { useState, useEffect } from 'react';
import { candidateAPI, interviewAPI, feedbackAPI } from '../services/api';
import { getUser } from '../utils/auth';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Navbar';
import '../styles/InterviewerDashboard.css';

const InterviewerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [candidates, setCandidates] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [feedbackForm, setFeedbackForm] = useState({
    interviewId: '',
    technicalRating: 5,
    communicationRating: 5,
    overallRating: 5,
    comments: '',
    recommendation: 'HIRE'
  });
  const [scheduleForm, setScheduleForm] = useState({
    candidateId: '',
    interviewerName: '',
    scheduledTime: '',
    duration: 60,
    type: 'TECHNICAL',
    meetingLink: '',
    location: '',
    notes: ''
  });
  const [profileForm, setProfileForm] = useState({
    fullName: '',
    email: '',
    department: '',
    specialization: ''
  });
  const user = getUser();
  const { globalCandidates, globalInterviews, globalUsers, addInterview, addFeedback, updateUser, getInterviewerNotifications, clearAll } = useAppContext();



  // Sorting, Filtering, Searching, Pagination
  const [sortField, setSortField] = useState('fullName');
  const [sortOrder, setSortOrder] = useState('asc');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [notifPage, setNotifPage] = useState(1);
  const notifPerPage = 5;

  const clearInterviewerData = () => {
    setFeedbackList([]);
    clearAll();
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setCandidates(globalCandidates);
      setInterviews(globalInterviews);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  useEffect(() => {
    setCandidates(globalCandidates);
    setInterviews(globalInterviews);
  }, [globalCandidates, globalInterviews]);

  const handleFeedbackChange = (e) => {
    setFeedbackForm({ ...feedbackForm, [e.target.name]: e.target.value });
  };

  const handleScheduleChange = (e) => {
    setScheduleForm({ ...scheduleForm, [e.target.name]: e.target.value });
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

  useEffect(() => {
    const currentUser = globalUsers.find(u => u.id === user?.id);
    if (currentUser) {
      setProfileForm({
        fullName: currentUser.fullName || '',
        email: currentUser.email || '',
        department: currentUser.department || '',
        specialization: currentUser.specialization || ''
      });
    }
  }, [globalUsers, user?.id]);

  const submitFeedback = async (e) => {
    e.preventDefault();
    if (!feedbackForm.interviewId || !feedbackForm.comments) {
      alert('Please fill in all required fields');
      return;
    }

    const newFeedback = {
      ...feedbackForm,
      interviewerId: user.id,
      interviewerName: user.fullName,
      submittedAt: new Date().toISOString()
    };

    console.log('Submitting feedback:', newFeedback);
    const addedFeedback = addFeedback(newFeedback);
    console.log('Added feedback:', addedFeedback);
    setFeedbackList(prev => [...prev, addedFeedback]);
    alert('Feedback submitted successfully!');
    setFeedbackForm({ interviewId: '', technicalRating: 5, communicationRating: 5, overallRating: 5, comments: '', recommendation: 'HIRE' });
  };

  const scheduleInterview = async (e) => {
    e.preventDefault();
    if (!scheduleForm.candidateId || !scheduleForm.scheduledTime || !scheduleForm.interviewerName) {
      alert('Please fill in all required fields');
      return;
    }

    const newInterview = {
      ...scheduleForm,
      candidateId: parseInt(scheduleForm.candidateId),
      interviewerId: user.id || 1,
      status: 'SCHEDULED',
      createdAt: new Date().toISOString()
    };

    addInterview(newInterview);
    alert('Interview scheduled successfully!');
    setScheduleForm({ candidateId: '', interviewerName: '', scheduledTime: '', duration: 60, type: 'TECHNICAL', meetingLink: '', location: '', notes: '' });
  };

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

  // Sorting logic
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

  // Pagination controls
  const renderPagination = (totalItems, page, setPage, perPage) => {
    const totalPages = Math.ceil(totalItems / perPage);
    if (totalPages <= 1) return null;
    return (
      <div className="pagination-controls">
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i}
            onClick={() => setPage(i + 1)}
            className={`page-btn ${page === i + 1 ? 'active' : ''}`}>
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
          <h1 className="admin-title">Interviewer Dashboard</h1>
          <p className="admin-welcome">Welcome {user?.fullName}! Manage interviews and provide feedback.</p>
        </div>

        <div className="admin-tabs">
          <button className={`admin-tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
          <button className={`admin-tab ${activeTab === 'candidates' ? 'active' : ''}`} onClick={() => setActiveTab('candidates')}>View Candidates</button>
          <button className={`admin-tab ${activeTab === 'schedule' ? 'active' : ''}`} onClick={() => setActiveTab('schedule')}>Schedule Interviews</button>
          <button className={`admin-tab ${activeTab === 'feedback' ? 'active' : ''}`} onClick={() => setActiveTab('feedback')}>Give Feedback</button>
          <button className={`admin-tab ${activeTab === 'calendar' ? 'active' : ''}`} onClick={() => setActiveTab('calendar')}>Calendar</button>
          <button className={`admin-tab ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>Notifications</button>
          <button className={`admin-tab ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>Profile</button>
          <button className="admin-tab btn-clear" onClick={clearInterviewerData}>Clear All</button>
        </div>

        <div className="admin-content">
           {activeTab === 'overview' && (
              <div className="admin-card">
                <h2 className="card-title">Overview</h2>
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>Total Interviews</h3>
                    <div className="stat-number">{globalInterviews.length}</div>
                  </div>
                  <div className="stat-card">
                    <h3>Feedback Given</h3>
                    <div className="stat-number">{feedbackList.length}</div>
                  </div>
                  <div className="stat-card">
                    <h3>Candidates Reviewed</h3>
                    <div className="stat-number">{globalCandidates.length}</div>
                  </div>
                </div>
              </div>
            )}

          {activeTab === 'candidates' && (
            <div className="admin-card">
              <h2 className="card-title">Candidates</h2>

              <div className="filter-sort-bar">
                <input
                  type="text"
                  placeholder="Search by name, position, or skills"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="admin-input"
                  style={{ width: '40%' }}
                />

                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="admin-input">
                  <option value="ALL">All Status</option>
                  <option value="APPLIED">Applied</option>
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

              {/* Filter, Search, and Sort */}
              {(() => {
                let filtered = globalCandidates;

                if (filterStatus !== 'ALL') {
                  filtered = filtered.filter(c => c.status === filterStatus);
                }

                if (searchTerm.trim() !== '') {
                  filtered = filtered.filter(c =>
                    c.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    c.position?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    c.skills?.toLowerCase().includes(searchTerm.toLowerCase())
                  );
                }

                const sorted = sortData(filtered);
                const paginated = paginate(sorted, currentPage, itemsPerPage);

                return filtered.length === 0 ? (
                  <p>No candidates found.</p>
                ) : (
                  <>
                    {paginated.map(c => (
                      <div key={c.id} className="interviewer-card">
                        <h3>{c.fullName}</h3>
                        <p>Position: {c.position}</p>
                        <p>Experience: {c.experience}</p>
                        <p>Skills: {c.skills}</p>
                        <p>Status: {c.status}</p>
                      </div>
                    ))}
                    {renderPagination(filtered.length, currentPage, setCurrentPage, itemsPerPage)}
                  </>
                );
              })()}
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="admin-card">
              <h2 className="card-title">Schedule Interviews</h2>
              <form onSubmit={scheduleInterview} className="admin-form">
                <div className="form-group">
                  <label>Interviewer Name *</label>
                  <input type="text" name="interviewerName" value={scheduleForm.interviewerName} onChange={handleScheduleChange} required className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Candidate *</label>
                  <select name="candidateId" value={scheduleForm.candidateId} onChange={handleScheduleChange} required className="admin-select">
                    <option value="">Select a candidate</option>
                    {globalCandidates.map(c => <option key={c.id} value={c.id}>{c.fullName}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Scheduled Time *</label>
                  <input type="datetime-local" name="scheduledTime" value={scheduleForm.scheduledTime} onChange={handleScheduleChange} required className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Duration (minutes)</label>
                  <input type="number" name="duration" value={scheduleForm.duration} onChange={handleScheduleChange} className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Interview Type</label>
                  <select name="type" value={scheduleForm.type} onChange={handleScheduleChange} className="admin-select">
                    <option value="TECHNICAL">Technical</option>
                    <option value="HR">HR</option>
                    <option value="BEHAVIORAL">Behavioral</option>
                    <option value="FINAL">Final</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Meeting Link</label>
                  <input type="url" name="meetingLink" value={scheduleForm.meetingLink} onChange={handleScheduleChange} placeholder="https://meet.google.com/..." className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input type="text" name="location" value={scheduleForm.location} onChange={handleScheduleChange} placeholder="Online / Room" className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Notes</label>
                  <textarea name="notes" value={scheduleForm.notes} onChange={handleScheduleChange} rows="3" className="admin-input"/>
                </div>
                <button type="submit" className="admin-btn">Schedule Interview</button>
              </form>
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="admin-card">
              <h2 className="card-title">Give Feedback</h2>
              <form onSubmit={submitFeedback} className="admin-form">
                <div className="form-group">
                  <label>Interview *</label>
                  <select name="interviewId" value={feedbackForm.interviewId} onChange={handleFeedbackChange} required className="admin-select">
                    <option value="">Select an interview</option>
                    {globalInterviews.map(i => {
                      const candidate = globalCandidates.find(c => c.id === i.candidateId);
                      return <option key={i.id} value={i.id}>{candidate?.fullName} - {i.type}</option>;
                    })}
                  </select>
                </div>
                <div className="form-group">
                  <label>Technical Rating (1-5)</label>
                  <input type="number" name="technicalRating" value={feedbackForm.technicalRating} onChange={handleFeedbackChange} min="1" max="5" className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Communication Rating (1-5)</label>
                  <input type="number" name="communicationRating" value={feedbackForm.communicationRating} onChange={handleFeedbackChange} min="1" max="5" className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Overall Rating (1-5)</label>
                  <input type="number" name="overallRating" value={feedbackForm.overallRating} onChange={handleFeedbackChange} min="1" max="5" className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Comments *</label>
                  <textarea name="comments" value={feedbackForm.comments} onChange={handleFeedbackChange} rows="4" required className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Recommendation</label>
                  <select name="recommendation" value={feedbackForm.recommendation} onChange={handleFeedbackChange} className="admin-select">
                    <option value="HIRE">Hire</option>
                    <option value="NO_HIRE">No Hire</option>
                    <option value="MAYBE">Maybe</option>
                  </select>
                </div>
                <button type="submit" className="admin-btn">Submit Feedback</button>
              </form>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div>
              <h2>Calendar View</h2>
              <div style={cardStyle}>
                <h3>Upcoming Interviews</h3>
                {interviews.filter(i => i.status === 'SCHEDULED').length === 0 ? (
                  <p>No upcoming interviews.</p>
                ) : (
                  interviews.filter(i => i.status === 'SCHEDULED').map(interview => (
                    <div key={interview.id} style={{ padding: '0.5rem', borderLeft: '4px solid #007bff', marginBottom: '0.5rem' }}>
                      <strong>{new Date(interview.scheduledTime).toLocaleDateString()}</strong> - {interview.type} Interview (Candidate #{interview.candidateId})
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div>
              <h2>Notifications</h2>
              {getInterviewerNotifications(user?.id).length === 0 ? (
                <div style={cardStyle}>
                  <p>No notifications yet.</p>
                </div>
              ) : (
                getInterviewerNotifications(user?.id).map(notification => (
                  <div key={notification.id} style={cardStyle}>
                    <p>{notification.message}</p>
                    <small>{new Date(notification.createdAt).toLocaleDateString()}</small>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="admin-card">
              <h2 className="card-title">Profile</h2>
              <form onSubmit={saveProfile} className="admin-form">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" name="fullName" value={profileForm.fullName} onChange={handleProfileChange} required className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" name="email" value={profileForm.email} onChange={handleProfileChange} required className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input type="text" name="department" value={profileForm.department} onChange={handleProfileChange} className="admin-input"/>
                </div>
                <div className="form-group">
                  <label>Specialization</label>
                  <input type="text" name="specialization" value={profileForm.specialization} onChange={handleProfileChange} className="admin-input"/>
                </div>
                <button type="submit" className="admin-btn">Save Profile</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default InterviewerDashboard;