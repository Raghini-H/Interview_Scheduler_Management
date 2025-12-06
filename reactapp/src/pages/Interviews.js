import React, { useState, useEffect } from 'react';
import { interviewAPI, candidateAPI, userAPI } from '../services/api';
import { getUser } from '../utils/auth';
import Navbar from '../components/Navbar';
import '../styles/Interviews.css';

const Interviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [interviewers, setInterviewers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingInterview, setEditingInterview] = useState(null);
  const [formData, setFormData] = useState({
    candidateId: '',
    interviewerId: '',
    scheduledTime: '',
    duration: 60,
    type: 'TECHNICAL',
    meetingLink: '',
    location: '',
    notes: ''
  });
  const user = getUser();

  useEffect(() => {
    fetchInterviews();
    fetchCandidates();
    fetchInterviewers();
  }, []);

  const fetchInterviews = async () => {
    try {
      const response = await interviewAPI.getAll();
      setInterviews(response.data);
    } catch (error) {
      console.error('Error fetching interviews:', error);
    }
  };

  const fetchCandidates = async () => {
    try {
      const response = await candidateAPI.getAll();
      setCandidates(response.data);
    } catch (error) {
      console.error('Error fetching candidates:', error);
    }
  };

  const fetchInterviewers = async () => {
    try {
      const response = await userAPI.getByRole('INTERVIEWER');
      setInterviewers(response.data);
    } catch (error) {
      console.error('Error fetching interviewers:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const interviewData = {
        ...formData
      };
      
      if (editingInterview) {
        await interviewAPI.update(editingInterview.id, interviewData);
      } else {
        await interviewAPI.create(interviewData);
      }
      fetchInterviews();
      resetForm();
    } catch (error) {
      console.error('Error saving interview:', error);
    }
  };

  const handleEdit = (interview) => {
    setEditingInterview(interview);
    setFormData({
      candidateId: interview.candidate.id,
      interviewerId: interview.interviewer.id,
      scheduledTime: interview.scheduledTime.slice(0, 16),
      duration: interview.duration,
      type: interview.type,
      meetingLink: interview.meetingLink || '',
      location: interview.location || '',
      notes: interview.notes || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this interview?')) {
      try {
        await interviewAPI.delete(id);
        fetchInterviews();
      } catch (error) {
        console.error('Error deleting interview:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      candidateId: '',
      interviewerId: '',
      scheduledTime: '',
      duration: 60,
      type: 'TECHNICAL',
      meetingLink: '',
      location: '',
      notes: ''
    });
    setEditingInterview(null);
    setShowForm(false);
  };



  return (
    <>
      <Navbar />
      <div className="interviews-container">
        <div className="interviews-header">
          <h1 className="interviews-title">Interview Management</h1>
          <button onClick={() => setShowForm(!showForm)} className="schedule-interview-btn">
            {showForm ? 'Cancel' : '+ Schedule Interview'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="interview-form">
            <h3 className="form-title">{editingInterview ? 'Edit Interview' : 'Schedule New Interview'}</h3>
            
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Candidate</label>
                <select
                  value={formData.candidateId}
                  onChange={(e) => setFormData({...formData, candidateId: e.target.value})}
                  required
                  className="form-select"
                >
                  <option value="">Select Candidate</option>
                  {candidates.map(candidate => (
                    <option key={candidate.id} value={candidate.id}>
                      {candidate.fullName} - {candidate.position}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Interviewer</label>
                <select
                  value={formData.interviewerId}
                  onChange={(e) => setFormData({...formData, interviewerId: e.target.value})}
                  required
                  className="form-select"
                >
                  <option value="">Select Interviewer</option>
                  {interviewers.map(interviewer => (
                    <option key={interviewer.id} value={interviewer.id}>
                      {interviewer.fullName} - {interviewer.department}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Scheduled Time</label>
                <input
                  type="datetime-local"
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData({...formData, scheduledTime: e.target.value})}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Duration (minutes)</label>
                <input
                  type="number"
                  placeholder="Duration (minutes)"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: parseInt(e.target.value)})}
                  min="15"
                  max="240"
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Interview Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="form-select"
                >
                  <option value="TECHNICAL">Technical</option>
                  <option value="HR">HR</option>
                  <option value="BEHAVIORAL">Behavioral</option>
                  <option value="FINAL">Final</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Meeting Link</label>
                <input
                  type="url"
                  placeholder="Meeting Link (Optional)"
                  value={formData.meetingLink}
                  onChange={(e) => setFormData({...formData, meetingLink: e.target.value})}
                  className="form-input"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                placeholder="Location (Optional)"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea
                placeholder="Notes (Optional)"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                rows="3"
                className="form-textarea"
              />
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {editingInterview ? 'Update' : 'Schedule'} Interview
              </button>
              <button type="button" onClick={resetForm} className="btn-cancel">
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="interviews-table-container">
          <table className="interviews-table">
            <thead className="table-header">
              <tr>
                <th>Candidate</th>
                <th>Interviewer</th>
                <th>Scheduled Time</th>
                <th>Type</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {interviews.map((interview) => (
                <tr key={interview.id} className="table-row">
                  <td><div className="candidate-info">{interview.candidate?.fullName}</div></td>
                  <td><div className="interviewer-info">{interview.interviewer?.fullName}</div></td>
                  <td><div className="interview-time">{new Date(interview.scheduledTime).toLocaleString()}</div></td>
                  <td><span className={`interview-type type-${interview.type?.toLowerCase()}`}>{interview.type}</span></td>
                  <td><span className="duration-badge">{interview.duration} min</span></td>
                  <td><span className={`status-badge status-${interview.status?.toLowerCase()}`}>{interview.status}</span></td>
                  <td>
                    <div className="action-buttons">
                      <button onClick={() => handleEdit(interview)} className="btn-edit">Edit</button>
                      <button onClick={() => handleDelete(interview.id)} className="btn-delete">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Interviews;