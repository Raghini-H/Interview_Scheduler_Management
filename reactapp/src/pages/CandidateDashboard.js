import React, { useState, useEffect } from 'react';
import { candidateAPI } from '../services/api';
import { getUser } from '../utils/auth';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Navbar';
import '../styles/CandidateDashboard.css';

const CandidateDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [interviews, setInterviews] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('candidateApplications');
    return saved ? JSON.parse(saved) : [];
  });
  const [notifications, setNotifications] = useState([]);
  const [applicationForm, setApplicationForm] = useState({
    fullName: '',
    position: '',
    experience: '',
    skills: '',
    resumeUrl: ''
  });

  const cardStyle = {
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '1rem',
    backgroundColor: 'white'
  };

  // Pagination states
  const [feedbackPage, setFeedbackPage] = useState(1);
  const [applicationsPage, setApplicationsPage] = useState(1);
  const itemsPerPage = 5;

  // Filtering and sorting
  const [filterText, setFilterText] = useState('');
  const [sortField, setSortField] = useState('appliedAt');
  const [sortOrder, setSortOrder] = useState('desc');


  const user = getUser();
  const { globalCandidates, globalInterviews, globalFeedback, globalNotifications, addCandidate, clearAll } = useAppContext();

  const clearCandidateData = () => {
    setApplications([]);
    setInterviews([]);
    setFeedback([]);
    setNotifications([]);
    localStorage.removeItem('candidateApplications');
    clearAll();
  };

  useEffect(() => {
    loadData();
  }, [globalCandidates, globalInterviews, globalFeedback, globalNotifications, user?.email]);

  const loadData = async () => {
    const candidate = globalCandidates.find(c => c.email === user?.email);
    if (candidate) {
      const candidateInterviews = globalInterviews.filter(i => i.candidateId === candidate.id);
      const candidateFeedback = globalFeedback.filter(f =>
        candidateInterviews.some(i => i.id === parseInt(f.interviewId))
      );
      const candidateNotifications = globalNotifications.filter(n => n.candidateId === candidate.id);
      setInterviews(candidateInterviews);
      setFeedback(candidateFeedback);
      setNotifications(candidateNotifications);
    } else {
      setInterviews([]);
      setFeedback([]);
      setNotifications([]);
    }
  };

  const handleFormChange = (e) => {
    setApplicationForm({ ...applicationForm, [e.target.name]: e.target.value });
  };

  const applyForInterview = async (e) => {
    e.preventDefault();
    if (!applicationForm.fullName || !applicationForm.position || !applicationForm.experience || !applicationForm.skills) {
      alert('Please fill in all required fields');
      return;
    }

    const newApplication = {
      fullName: applicationForm.fullName,
      email: user.email,
      position: applicationForm.position,
      experience: applicationForm.experience,
      skills: applicationForm.skills,
      resumeUrl: applicationForm.resumeUrl,
      status: 'APPLIED',
      appliedAt: new Date().toISOString().split('T')[0]
    };

    addCandidate(newApplication);
    const newApplications = [...applications, { ...newApplication, id: Date.now() }];
    setApplications(newApplications);
    localStorage.setItem('candidateApplications', JSON.stringify(newApplications));

    try {
      await candidateAPI.create(newApplication);
    } catch {
      console.log('Backend unavailable, using local state');
    }

    alert('Application submitted successfully!');
    setApplicationForm({ fullName: '', position: '', experience: '', skills: '', resumeUrl: '' });
  };

  useEffect(() => {
    loadData();
    
    // Check for newly scheduled interviews and add notifications
    const candidate = globalCandidates.find(c => c.email === user?.email);
    if (candidate) {
      const candidateInterviews = globalInterviews.filter(i => i.candidateId === candidate.id);
      
      candidateInterviews.forEach(interview => {
        if (interview.status === 'SCHEDULED') {
          // Check if notification already exists for this interview
          const existingNotification = notifications.find(n => 
            n.interviewId === interview.id && n.type === 'INTERVIEW_SCHEDULED'
          );
          
          if (!existingNotification) {
            const newNotification = {
              id: Date.now(),
              candidateId: candidate.id,
              interviewId: interview.id,
              type: 'INTERVIEW_SCHEDULED',
              message: `Your ${interview.type} interview has been scheduled for ${new Date(interview.scheduledTime).toLocaleDateString()}`,
              createdAt: new Date().toISOString(),
              read: false
            };
            
            setNotifications(prev => [...prev, newNotification]);
          }
        }
      });
    }
  }, [globalCandidates, globalInterviews, globalFeedback, globalNotifications, user?.email]);
  // Pagination helpers
  const paginate = (array, page) => {
    const start = (page - 1) * itemsPerPage;
    return array.slice(start, start + itemsPerPage);
  };

  // Sorting & Filtering
  const filteredApplications = applications
    .filter(app =>
      app.position.toLowerCase().includes(filterText.toLowerCase()) ||
      app.status.toLowerCase().includes(filterText.toLowerCase())
    )
    .sort((a, b) => {
      const valueA = a[sortField]?.toLowerCase?.() || a[sortField];
      const valueB = b[sortField]?.toLowerCase?.() || b[sortField];
      if (valueA < valueB) return sortOrder === 'asc' ? -1 : 1;
      if (valueA > valueB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

  const paginatedFeedback = paginate(feedback, feedbackPage);
  const paginatedApplications = paginate(filteredApplications, applicationsPage);

  return (
    <>
      <Navbar />
      <div className="candidate-dashboard">
        <div className="admin-header">
          <h1 className="admin-title">Candidate Dashboard</h1>
          <p className="admin-welcome">Welcome {user?.fullName}! Manage your applications and interviews.</p>
        </div>
        <div className="admin-tabs">
          <button className={`admin-tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
          <button className={`admin-tab ${activeTab === 'apply' ? 'active' : ''}`} onClick={() => setActiveTab('apply')}>Apply</button>
          <button className={`admin-tab ${activeTab === 'feedback' ? 'active' : ''}`} onClick={() => setActiveTab('feedback')}>Feedback</button>
          <button className={`admin-tab ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>Notifications</button>
          <button className={`admin-tab ${activeTab === 'applications' ? 'active' : ''}`} onClick={() => setActiveTab('applications')}>My Applications</button>
          <button className="admin-tab danger" onClick={() => { if (window.confirm('Clear all candidate data?')) clearCandidateData(); }}>Clear All</button>
        </div>

        <div className="admin-content">

          {activeTab === 'overview' && (
            <div className="admin-card">
              <h2 className="card-title">Overview</h2>
              <div className="stats-grid">
                <div className="stat-card"><h3>Applications</h3><div className="stat-number">{applications.length}</div></div>
                <div className="stat-card"><h3>Interviews Scheduled</h3><div className="stat-number">{globalInterviews.filter(i=>i.status=='SCHEDULED').length}</div></div>
                <div className="stat-card"><h3>Feedback Received</h3><div className="stat-number">{globalFeedback.length}</div></div>
              </div>
            </div>
          )}
          {activeTab === 'apply' && (
            <div className="admin-card">
              <h2 className="card-title">Apply for Interview</h2>
              <form onSubmit={applyForInterview} className="admin-form">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input type="text" name="fullName" value={applicationForm.fullName} onChange={handleFormChange} className="admin-input" required />
                </div>

                <div className="form-group">
                  <label className="form-label">Position *</label>
                  <input type="text" name="position" value={applicationForm.position} onChange={handleFormChange} className="admin-input" required />
                </div>

                <div className="form-group">
                  <label className="form-label">Experience *</label>
                  <input type="text" name="experience" value={applicationForm.experience} onChange={handleFormChange} className="admin-input" required />
                </div>

                <div className="form-group">
                  <label className="form-label">Skills *</label>
                  <textarea name="skills" value={applicationForm.skills} onChange={handleFormChange} className="admin-input" rows="3" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Resume URL</label>
                  <input type="url" name="resumeUrl" value={applicationForm.resumeUrl} onChange={handleFormChange} className="admin-input" />
                </div>

                <button type="submit" className="admin-btn">Submit Application</button>
              </form>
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
          <div className="admin-card">
            <h2 className="card-title">Notifications</h2>
            {globalNotifications.length === 0 ? (
              <div style={cardStyle}><p>No notifications yet.</p></div>
            ) : (
              globalNotifications.map(notification => (
                <div key={notification.id} style={cardStyle}>
                  <p>{notification.message}</p>
                  <small>{new Date(notification.createdAt).toLocaleDateString()}</small>
                </div>
              ))
            )}
          </div>
        )}


          {/* My Applications with filtering, sorting, pagination */}
          {activeTab === 'applications' && (
            <div className="admin-card">
              <h2 className="card-title">My Applications</h2>

              {applications.length === 0 ? (
                <p>No applications submitted.</p>
              ) : (
                <>
                  <div className="filter-sort">
                    <input
                      type="text"
                      placeholder="Filter by position or status"
                      value={filterText}
                      onChange={(e) => setFilterText(e.target.value)}
                      className="admin-input"
                    />
                    <select value={sortField} onChange={(e) => setSortField(e.target.value)} className="admin-input">
                      <option value="appliedAt">Date</option>
                      <option value="fullName">Full Name</option>
                      <option value="position">Position</option>
                      <option value="status">Status</option>
                    </select>
                    <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="admin-input">
                      <option value="desc">Descending</option>
                      <option value="asc">Ascending</option>
                    </select>
                  </div>

                  <table className="admin-table">
                    <thead>
                      <tr><th>Full Name</th><th>Position</th><th>Experience</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {paginatedApplications.map(app => (
                        <tr key={app.id}>
                          <td>{app.fullName}</td>
                          <td>{app.position}</td>
                          <td>{app.experience}</td>
                          <td><span className={`status-badge status-${app.status?.toLowerCase()}`}>{app.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>


                  <div className="pagination">
                    <button disabled={applicationsPage === 1} onClick={() => setApplicationsPage(applicationsPage - 1)}>Prev</button>
                    <span>Page {applicationsPage} of {Math.ceil(filteredApplications.length / itemsPerPage)}</span>
                    <button disabled={applicationsPage >= Math.ceil(filteredApplications.length / itemsPerPage)} onClick={() => setApplicationsPage(applicationsPage + 1)}>Next</button>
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
export default CandidateDashboard;
