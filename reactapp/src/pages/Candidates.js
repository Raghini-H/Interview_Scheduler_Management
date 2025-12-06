import React, { useState, useEffect } from 'react';
import { candidateAPI } from '../services/api';
import Navbar from '../components/Navbar';
import '../styles/Candidates.css';

const Candidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    skills: '',
    status: 'APPLIED'
  });

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const response = await candidateAPI.getAll();
      setCandidates(response.data);
    } catch (error) {
      console.error('Error fetching candidates:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCandidate) {
        await candidateAPI.update(editingCandidate.id, formData);
      } else {
        await candidateAPI.create(formData);
      }
      fetchCandidates();
      resetForm();
    } catch (error) {
      console.error('Error saving candidate:', error);
    }
  };

  const handleEdit = (candidate) => {
    setEditingCandidate(candidate);
    setFormData(candidate);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this candidate?')) {
      try {
        await candidateAPI.delete(id);
        fetchCandidates();
      } catch (error) {
        console.error('Error deleting candidate:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      position: '',
      experience: '',
      skills: '',
      status: 'APPLIED'
    });
    setEditingCandidate(null);
    setShowForm(false);
  };



  return (
    <>
      <Navbar />
      <div className="candidates-container">
        <div className="candidates-header">
          <h1 className="candidates-title">Candidates Management</h1>
          <button onClick={() => setShowForm(!showForm)} className="add-candidate-btn">
            {showForm ? 'Cancel' : '+ Add Candidate'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="candidate-form">
            <h3 className="form-title">{editingCandidate ? 'Edit Candidate' : 'Add New Candidate'}</h3>
            
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Position</label>
                <input
                  type="text"
                  placeholder="Enter position"
                  value={formData.position}
                  onChange={(e) => setFormData({...formData, position: e.target.value})}
                  required
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Experience</label>
                <input
                  type="text"
                  placeholder="Enter experience"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Skills</label>
                <input
                  type="text"
                  placeholder="Enter skills (comma separated)"
                  value={formData.skills}
                  onChange={(e) => setFormData({...formData, skills: e.target.value})}
                  className="form-input"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="form-select"
              >
                <option value="APPLIED">Applied</option>
                <option value="SCREENING">Screening</option>
                <option value="INTERVIEW_SCHEDULED">Interview Scheduled</option>
                <option value="INTERVIEWED">Interviewed</option>
                <option value="SELECTED">Selected</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {editingCandidate ? 'Update' : 'Create'} Candidate
              </button>
              <button type="button" onClick={resetForm} className="btn-cancel">
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="candidates-table-container">
          <table className="candidates-table">
            <thead className="table-header">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th>Status</th>
                <th>Applied Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((candidate) => (
                <tr key={candidate.id} className="table-row">
                  <td>
                    <div className="candidate-name">{candidate.fullName}</div>
                  </td>
                  <td>
                    <div className="candidate-email">{candidate.email}</div>
                  </td>
                  <td>{candidate.position}</td>
                  <td>
                    <span className={`status-badge status-${candidate.status?.toLowerCase().replace('_', '-')}`}>
                      {candidate.status?.replace('_', ' ')}
                    </span>
                  </td>
                  <td>{new Date(candidate.appliedAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button onClick={() => handleEdit(candidate)} className="btn-edit">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(candidate.id)} className="btn-delete">
                        Delete
                      </button>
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

export default Candidates;