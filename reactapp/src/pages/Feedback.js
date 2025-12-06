import React, { useState, useEffect } from 'react';
import { feedbackAPI, interviewAPI } from '../services/api';
import { getUser } from '../utils/auth';
import Navbar from '../components/Navbar';
import '../styles/Feedback.css';

const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingFeedback, setEditingFeedback] = useState(null);
  const [formData, setFormData] = useState({
    interviewId: '',
    technicalRating: 1,
    communicationRating: 1,
    overallRating: 1,
    comments: '',
    recommendation: 'PENDING'
  });
  const user = getUser();

  useEffect(() => {
    fetchFeedbacks();
    fetchInterviews();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const response = await feedbackAPI.getAll();
      setFeedbacks(response.data);
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
    }
  };

  const fetchInterviews = async () => {
    try {
      const response = await interviewAPI.getAll();
      setInterviews(response.data.filter(interview => interview.status === 'COMPLETED'));
    } catch (error) {
      console.error('Error fetching interviews:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const feedbackData = {
        ...formData,
        interviewerId: user.id
      };
      
      if (editingFeedback) {
        await feedbackAPI.update(editingFeedback.id, feedbackData);
      } else {
        await feedbackAPI.create(feedbackData);
      }
      fetchFeedbacks();
      resetForm();
    } catch (error) {
      console.error('Error saving feedback:', error);
    }
  };

  const handleEdit = (feedback) => {
    setEditingFeedback(feedback);
    setFormData({
      interviewId: feedback.interview.id,
      technicalRating: feedback.technicalRating,
      communicationRating: feedback.communicationRating,
      overallRating: feedback.overallRating,
      comments: feedback.comments,
      recommendation: feedback.recommendation
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        await feedbackAPI.delete(id);
        fetchFeedbacks();
      } catch (error) {
        console.error('Error deleting feedback:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      interviewId: '',
      technicalRating: 1,
      communicationRating: 1,
      overallRating: 1,
      comments: '',
      recommendation: 'PENDING'
    });
    setEditingFeedback(null);
    setShowForm(false);
  };



  return (
    <>
      <Navbar />
      <div className="feedback-container">
        <div className="feedback-header">
          <h1 className="feedback-title">Interview Feedback</h1>
          <button onClick={() => setShowForm(!showForm)} className="add-feedback-btn">
            {showForm ? 'Cancel' : '+ Add Feedback'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="feedback-form">
            <h3 className="form-title">{editingFeedback ? 'Edit Feedback' : 'Submit New Feedback'}</h3>
            
            <div className="form-section">
              <div className="section-title">Interview Details</div>
              <div className="form-group">
                <label className="form-label">Select Interview</label>
                <select
                  value={formData.interviewId}
                  onChange={(e) => setFormData({...formData, interviewId: e.target.value})}
                  required
                  className="form-select"
                >
                  <option value="">Select Interview</option>
                  {interviews.map(interview => (
                    <option key={interview.id} value={interview.id}>
                      {interview.candidate?.fullName} - {new Date(interview.scheduledTime).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="form-section">
              <div className="section-title">Ratings (1-5 Scale)</div>
              <div className="rating-group">
                <div className="rating-item">
                  <div>
                    <div className="rating-label">Technical Skills</div>
                    <div className="rating-scale">Rate technical competency and problem-solving</div>
                  </div>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={formData.technicalRating}
                    onChange={(e) => setFormData({...formData, technicalRating: parseInt(e.target.value)})}
                    className="rating-input"
                  />
                </div>
                
                <div className="rating-item">
                  <div>
                    <div className="rating-label">Communication Skills</div>
                    <div className="rating-scale">Rate clarity and interpersonal skills</div>
                  </div>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={formData.communicationRating}
                    onChange={(e) => setFormData({...formData, communicationRating: parseInt(e.target.value)})}
                    className="rating-input"
                  />
                </div>
                
                <div className="rating-item">
                  <div>
                    <div className="rating-label">Overall Performance</div>
                    <div className="rating-scale">Rate overall interview performance</div>
                  </div>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={formData.overallRating}
                    onChange={(e) => setFormData({...formData, overallRating: parseInt(e.target.value)})}
                    className="rating-input"
                  />
                </div>
              </div>
            </div>
            
            <div className="form-section">
              <div className="section-title">Comments & Recommendation</div>
              <div className="form-group">
                <label className="form-label">Detailed Comments</label>
                <textarea
                  placeholder="Provide detailed feedback about the candidate's performance..."
                  value={formData.comments}
                  onChange={(e) => setFormData({...formData, comments: e.target.value})}
                  required
                  rows="4"
                  className="form-textarea"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Final Recommendation</label>
                <div className="recommendation-group">
                  {['HIRE', 'REJECT', 'MAYBE', 'PENDING'].map(rec => (
                    <div 
                      key={rec}
                      className={`recommendation-option ${formData.recommendation === rec ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, recommendation: rec})}
                    >
                      <input
                        type="radio"
                        name="recommendation"
                        value={rec}
                        checked={formData.recommendation === rec}
                        onChange={() => {}}
                        className="recommendation-radio"
                      />
                      <span className="recommendation-text">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {editingFeedback ? 'Update' : 'Submit'} Feedback
              </button>
              <button type="button" onClick={resetForm} className="btn-cancel">
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="feedback-table-container">
          <table className="feedback-table">
            <thead className="table-header">
              <tr>
                <th>Candidate</th>
                <th>Interview Date</th>
                <th>Ratings</th>
                <th>Recommendation</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((feedback) => (
                <tr key={feedback.id} className="table-row">
                  <td><div className="interview-info">{feedback.interview?.candidate?.fullName}</div></td>
                  <td><div className="interviewer-info">{new Date(feedback.interview?.scheduledTime).toLocaleDateString()}</div></td>
                  <td>
                    <div className="rating-display">
                      <div className="rating-item-display">
                        <span>Technical:</span>
                        <span className="rating-value">{feedback.technicalRating}/5</span>
                      </div>
                      <div className="rating-item-display">
                        <span>Communication:</span>
                        <span className="rating-value">{feedback.communicationRating}/5</span>
                      </div>
                      <div className="rating-item-display">
                        <span>Overall:</span>
                        <span className="rating-value">{feedback.overallRating}/5</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`recommendation-badge recommendation-${feedback.recommendation?.toLowerCase()}`}>
                      {feedback.recommendation}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button onClick={() => handleEdit(feedback)} className="btn-edit">Edit</button>
                      <button onClick={() => handleDelete(feedback.id)} className="btn-delete">Delete</button>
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

export default Feedback;