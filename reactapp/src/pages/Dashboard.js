import React, { useState, useEffect } from 'react';
import { candidateAPI, interviewAPI, feedbackAPI } from '../services/api';
import { getUser } from '../utils/auth';
import Navbar from '../components/Navbar';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCandidates: 0,
    totalInterviews: 0,
    totalFeedback: 0,
    pendingInterviews: 0
  });
  const [recentInterviews, setRecentInterviews] = useState([]);
  const user = getUser();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [candidatesRes, interviewsRes, feedbackRes] = await Promise.all([
        candidateAPI.getAll(),
        interviewAPI.getAll(),
        feedbackAPI.getAll()
      ]);

      setStats({
        totalCandidates: candidatesRes.data.length,
        totalInterviews: interviewsRes.data.length,
        totalFeedback: feedbackRes.data.length,
        pendingInterviews: interviewsRes.data.filter(i => i.status === 'SCHEDULED').length
      });

      setRecentInterviews(interviewsRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };



  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard Overview</h1>
          <p className="dashboard-subtitle">Welcome back, {user?.fullName || user?.email}</p>
        </div>

        <div className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-title">Total Candidates</div>
                <div className="stat-icon candidates">👥</div>
              </div>
              <div className="stat-number">{stats.totalCandidates}</div>
              <div className="stat-change positive">+12% from last month</div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-title">Total Interviews</div>
                <div className="stat-icon interviews">📅</div>
              </div>
              <div className="stat-number">{stats.totalInterviews}</div>
              <div className="stat-change positive">+8% from last month</div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-title">Pending Interviews</div>
                <div className="stat-icon pending">⏳</div>
              </div>
              <div className="stat-number">{stats.pendingInterviews}</div>
              <div className="stat-change">Scheduled this week</div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-title">Total Feedback</div>
                <div className="stat-icon feedback">📝</div>
              </div>
              <div className="stat-number">{stats.totalFeedback}</div>
              <div className="stat-change positive">+15% completion rate</div>
            </div>
          </div>
        </div>

        <div className="recent-section">
          <div className="recent-header">
            <h2 className="recent-title">Recent Interviews</h2>
            <p className="recent-subtitle">Latest interview activities and updates</p>
          </div>
          {recentInterviews.length > 0 ? (
            <table className="recent-table">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Interviewer</th>
                  <th>Scheduled Time</th>
                  <th>Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentInterviews.map((interview) => (
                  <tr key={interview.id}>
                    <td>{interview.candidate?.fullName}</td>
                    <td>{interview.interviewer?.fullName}</td>
                    <td>{new Date(interview.scheduledTime).toLocaleString()}</td>
                    <td>{interview.type}</td>
                    <td>
                      <span className={`status-badge status-${interview.status?.toLowerCase()}`}>
                        {interview.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📅</div>
              <div className="empty-message">No interviews scheduled yet</div>
              <div className="empty-submessage">Start by scheduling your first interview</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;