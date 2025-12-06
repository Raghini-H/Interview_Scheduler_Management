import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { getUser } from '../utils/auth';
import Navbar from '../components/Navbar';
import '../styles/AdminDashboard.css'; // import base styles
import '../styles/RecruiterDashboard.css';


const RecruiterDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [editingInterview, setEditingInterview] = useState(null);
  const [editForm, setEditForm] = useState({ scheduledTime: '' });
  const { globalCandidates, globalInterviews, globalUsers, updateInterview, clearAll } = useAppContext();
  const user = getUser();

  
  // Pagination
  const itemsPerPage = 5;
  const [candidatePage, setCandidatePage] = useState(1);
  const [interviewerPage, setInterviewerPage] = useState(1);
  const [interviewPage, setInterviewPage] = useState(1);

  // Sorting
  const [candidateSortField, setCandidateSortField] = useState('fullName');
  const [candidateSortOrder, setCandidateSortOrder] = useState('asc');
  const [interviewerSortOrder, setInterviewerSortOrder] = useState('asc');
  const [interviewSortOrder, setInterviewSortOrder] = useState('asc');

  // Searching / Filtering
  const [candidateSearch, setCandidateSearch] = useState('');
  const [interviewerSearch, setInterviewerSearch] = useState('');
  const [interviewSearch, setInterviewSearch] = useState('');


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

  const handleEditInterview = (interview) => {
    setEditingInterview(interview.id);
    setEditForm({ scheduledTime: interview.scheduledTime });
  };

  const saveInterviewEdit = (interviewId) => {
    updateInterview(interviewId, { scheduledTime: editForm.scheduledTime });
    setEditingInterview(null);
    alert('Interview schedule updated successfully!');
  };

  const cancelEdit = () => {
    setEditingInterview(null);
    setEditForm({ scheduledTime: '' });
  };
  const uniqueInterviewers = [...new Set(globalInterviews.map(i => i.interviewerName).filter(name => name))];

  const sortData = (data, field, order) => {
  if (!field) return data;
    return [...data].sort((a, b) => {
      if (typeof a[field] === 'string') {
        return order === 'asc'
          ? a[field].localeCompare(b[field])
          : b[field].localeCompare(a[field]);
      }
      return order === 'asc' ? a[field] - b[field] : b[field] - a[field];
    });
  };

  const filterCandidates = useMemo(() => {
    return sortData(
      globalCandidates.filter(c =>
        c.fullName.toLowerCase().includes(candidateSearch.toLowerCase()) ||
        c.email.toLowerCase().includes(candidateSearch.toLowerCase()) ||
        c.position.toLowerCase().includes(candidateSearch.toLowerCase())
      ),
      candidateSortField,
      candidateSortOrder
    );
  }, [globalCandidates, candidateSearch, candidateSortField, candidateSortOrder]);

  const filterInterviewers = useMemo(() => {
    return sortData(
      uniqueInterviewers.filter(name =>
        name.toLowerCase().includes(interviewerSearch.toLowerCase())
      ).map(name => ({ name })),
      'name',
      interviewerSortOrder
    );
  }, [uniqueInterviewers, interviewerSearch, interviewerSortOrder]);

  const filterInterviews = useMemo(() => {
    return sortData(
      globalInterviews.filter(i => {
        const candidate = globalCandidates.find(c => c.id === i.candidateId);
        return (
          i.type.toLowerCase().includes(interviewSearch.toLowerCase()) ||
          (candidate?.fullName.toLowerCase().includes(interviewSearch.toLowerCase()))
        );
      }),
      'scheduledTime',
      interviewSortOrder
    );
  }, [globalInterviews, globalCandidates, interviewSearch, interviewSortOrder]);


  return (
    <>
      <Navbar />
      <div className="admin-dashboard">
        <div className="admin-header">
          <h1 className="admin-title">Recruiter Dashboard</h1>
          <p className="admin-welcome">Welcome {user?.fullName}! Manage candidates and coordinate interviews.</p>
        </div>

        <div className="admin-tabs">
          <button className={`admin-tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
          <button className={`admin-tab ${activeTab === 'candidates' ? 'active' : ''}`} onClick={() => setActiveTab('candidates')}>View Candidates</button>
          <button className={`admin-tab ${activeTab === 'interviewers' ? 'active' : ''}`} onClick={() => setActiveTab('interviewers')}>View Interviewers</button>
          <button className={`admin-tab ${activeTab === 'interviews' ? 'active' : ''}`} onClick={() => setActiveTab('interviews')}>View Interviews</button>
          <button className="admin-tab btn-clear" onClick={() => { if (window.confirm('Clear all data?')) clearAll() }}>Clear All</button>
        </div>

        <div className="admin-content">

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
                  <h3>Available Interviewers</h3>
                  <div className="stat-number">{globalUsers.filter(u => u.role === 'INTERVIEWER').length}</div>
                </div>
              </div>
            </div>
          )}


          {/* Candidates */}
          {activeTab === 'candidates' && (
            <div className="admin-card">
              <h2 className="card-title">Candidates</h2>
              <div className="filter-controls">
                <input
                  type="text"
                  placeholder="Search candidates..."
                  value={candidateSearch}
                  onChange={(e) => { setCandidateSearch(e.target.value); setCandidatePage(1); }}
                  className="admin-input"
                />
                <select value={candidateSortField} onChange={(e) => setCandidateSortField(e.target.value)} className="admin-select">
                  <option value="fullName">Name</option>
                  <option value="position">Position</option>
                  <option value="experience">Experience</option>
                  <option value="status">Status</option>
                </select>
                <select value={candidateSortOrder} onChange={(e) => setCandidateSortOrder(e.target.value)} className="admin-select">
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>

              {filterCandidates.slice((candidatePage - 1) * itemsPerPage, candidatePage * itemsPerPage).map(candidate => (
                <div key={candidate.id} className="recruiter-card">
                  <h3>{candidate.fullName}</h3>
                  <p>Email: {candidate.email}</p>
                  <p>Position: {candidate.position}</p>
                  <p>Experience: {candidate.experience}</p>
                  <p>Skills: {candidate.skills}</p>
                  <p>Status: {candidate.status}</p>
                </div>
              ))}

              {/* Pagination */}
              <div className="pagination-controls">
                <button disabled={candidatePage === 1} onClick={() => setCandidatePage(prev => prev - 1)}>Prev</button>
                <span>Page {candidatePage} of {Math.ceil(filterCandidates.length / itemsPerPage)}</span>
                <button disabled={candidatePage === Math.ceil(filterCandidates.length / itemsPerPage)} onClick={() => setCandidatePage(prev => prev + 1)}>Next</button>
              </div>
            </div>
          )}
           {/* Interviewers */}
          {activeTab === 'interviewers' && (
            <div className="admin-card">
              <h2 className="card-title">Interviewers</h2>
              <div className="filter-controls">
                <input
                  type="text"
                  placeholder="Search interviewers..."
                  value={interviewerSearch}
                  onChange={(e) => { setInterviewerSearch(e.target.value); setInterviewerPage(1); }}
                  className="admin-input"
                />
                <select value={interviewerSortOrder} onChange={(e) => setInterviewerSortOrder(e.target.value)} className="admin-select">
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>

              {filterInterviewers.slice((interviewerPage - 1) * itemsPerPage, interviewerPage * itemsPerPage).map(interviewer => (
                <div key={interviewer.name} className="recruiter-card">
                  <h3>Interviewer : {interviewer.name}</h3>
                </div>
              ))}

              <div className="pagination-controls">
                <button disabled={interviewerPage === 1} onClick={() => setInterviewerPage(prev => prev - 1)}>Prev</button>
                <span>Page {interviewerPage} of {Math.ceil(filterInterviewers.length / itemsPerPage)}</span>
                <button disabled={interviewerPage === Math.ceil(filterInterviewers.length / itemsPerPage)} onClick={() => setInterviewerPage(prev => prev + 1)}>Next</button>
              </div>
            </div>
          )}

          {/* Interviews */}
          {activeTab === 'interviews' && (
            <div className="admin-card">
              <h2 className="card-title">Interviews</h2>
              <div className="filter-controls">
                <input
                  type="text"
                  placeholder="Search interviews..."
                  value={interviewSearch}
                  onChange={(e) => { setInterviewSearch(e.target.value); setInterviewPage(1); }}
                  className="admin-input"
                />
                <select value={interviewSortOrder} onChange={(e) => setInterviewSortOrder(e.target.value)} className="admin-select">
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>

              {filterInterviews.slice((interviewPage - 1) * itemsPerPage, interviewPage * itemsPerPage).map(interview => {
                const candidate = globalCandidates.find(c => c.id === interview.candidateId);
                return (
                  <div key={interview.id} className="recruiter-card">
                    <h3>{interview.type} Interview</h3>
                    <p>Candidate: {candidate?.fullName || 'Unknown'}</p>
                    <p>Interviewer: {interview.interviewerName || 'Unknown'}</p>
                    {editingInterview === interview.id ? (
                      <div className="edit-interview-form">
                        <label>Scheduled Time:</label>
                        <input
                          type="datetime-local"
                          value={editForm.scheduledTime}
                          onChange={(e) => setEditForm({ scheduledTime: e.target.value })}
                        />
                        <button className="admin-btn btn-save" onClick={() => saveInterviewEdit(interview.id)}>Save</button>
                        <button className="admin-btn btn-cancel" onClick={cancelEdit}>Cancel</button>
                      </div>
                    ) : (

                      <div className="interview-info">
                        <p>Date: {new Date(interview.scheduledTime).toLocaleDateString()}</p>
                        <p>Time: {new Date(interview.scheduledTime).toLocaleTimeString()}</p>
                        <p>Duration: {interview.duration} minutes</p>
                        <p>Status: {interview.status}</p>
                        <button className="admin-btn btn-edit" onClick={() => handleEditInterview(interview)}>Edit Schedule</button>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pagination-controls">
                <button disabled={interviewPage === 1} onClick={() => setInterviewPage(prev => prev - 1)}>Prev</button>
                <span>Page {interviewPage} of {Math.ceil(filterInterviews.length / itemsPerPage)}</span>
                <button disabled={interviewPage === Math.ceil(filterInterviews.length / itemsPerPage)} onClick={() => setInterviewPage(prev => prev + 1)}>Next</button>
              </div>
            </div>
          )}


        </div>
      </div>
    </>
  );
};

export default RecruiterDashboard;