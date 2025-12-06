import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [globalCandidates, setGlobalCandidates] = useState(() => {
    const saved = localStorage.getItem('globalCandidates');
    return saved ? JSON.parse(saved) : [];
  });
  const [globalInterviews, setGlobalInterviews] = useState(() => {
    const saved = localStorage.getItem('globalInterviews');
    return saved ? JSON.parse(saved) : [];
  });
  const [globalFeedback, setGlobalFeedback] = useState(() => {
    const saved = localStorage.getItem('globalFeedback');
    return saved ? JSON.parse(saved) : [];
  });
  const [globalNotifications, setGlobalNotifications] = useState(() => {
    const saved = localStorage.getItem('globalNotifications');
    return saved ? JSON.parse(saved) : [];
  });
  const [globalUsers, setGlobalUsers] = useState(() => {
    const saved = localStorage.getItem('globalUsers');
    return saved ? JSON.parse(saved) : [
      { id: 1, fullName: 'John Interviewer', email: 'interviewer@example.com', role: 'INTERVIEWER' },
      { id: 2, fullName: 'Jane HR', email: 'hr@example.com', role: 'HR_MANAGER' },
      { id: 3, fullName: 'Bob Admin', email: 'admin@example.com', role: 'ADMIN' }
    ];
  });

  const addCandidate = (candidate) => {
    const newCandidates = [...globalCandidates, { ...candidate, id: Date.now() }];
    setGlobalCandidates(newCandidates);
    localStorage.setItem('globalCandidates', JSON.stringify(newCandidates));
  };

  const addInterview = (interview) => {
    const newInterview = { ...interview, id: Date.now() };
    const newInterviews = [...globalInterviews, newInterview];
    setGlobalInterviews(newInterviews);
    localStorage.setItem('globalInterviews', JSON.stringify(newInterviews));
    
    // Add notification to candidate
    const notification = {
      id: Date.now() + 1,
      candidateId: interview.candidateId,
      message: `Interview scheduled for ${new Date(interview.scheduledTime).toLocaleDateString()} at ${new Date(interview.scheduledTime).toLocaleTimeString()}`,
      type: 'INTERVIEW_SCHEDULED',
      createdAt: new Date().toISOString()
    };
    const newNotifications = [...globalNotifications, notification];
    setGlobalNotifications(newNotifications);
    localStorage.setItem('globalNotifications', JSON.stringify(newNotifications));
    
    return newInterview;
  };

  const addFeedback = (feedback) => {
    const newFeedback = { ...feedback, id: Date.now() };
    const newFeedbackList = [...globalFeedback, newFeedback];
    setGlobalFeedback(newFeedbackList);
    localStorage.setItem('globalFeedback', JSON.stringify(newFeedbackList));
    
    // Add notification to candidate
    const interview = globalInterviews.find(i => i.id === parseInt(feedback.interviewId));
    if (interview) {
      const notification = {
        id: Date.now() + 2,
        candidateId: interview.candidateId,
        message: `Feedback received for your ${interview.type} interview`,
        type: 'FEEDBACK_RECEIVED',
        createdAt: new Date().toISOString()
      };
      const newNotifications = [...globalNotifications, notification];
      setGlobalNotifications(newNotifications);
      localStorage.setItem('globalNotifications', JSON.stringify(newNotifications));
    }
    
    return newFeedback;
  };

  const getCandidateNotifications = (candidateId) => {
    return globalNotifications.filter(n => n.candidateId === candidateId);
  };

  const getCandidateInterviews = (candidateId) => {
    return globalInterviews.filter(i => i.candidateId === candidateId);
  };

  const getCandidateFeedback = (candidateId) => {
    const candidateInterviews = getCandidateInterviews(candidateId);
    console.log('Candidate interviews:', candidateInterviews);
    console.log('Global feedback:', globalFeedback);
    const feedback = globalFeedback.filter(f => 
      candidateInterviews.some(i => i.id === parseInt(f.interviewId))
    );
    console.log('Filtered feedback:', feedback);
    return feedback;
  };

  const updateInterview = (interviewId, updatedData) => {
    const updatedInterviews = globalInterviews.map(interview => 
      interview.id === interviewId ? { ...interview, ...updatedData } : interview
    );
    setGlobalInterviews(updatedInterviews);
    localStorage.setItem('globalInterviews', JSON.stringify(updatedInterviews));
    
    // Add notifications for schedule change
    const interview = updatedInterviews.find(i => i.id === interviewId);
    if (interview) {
      const notifications = [
        {
          id: Date.now(),
          candidateId: interview.candidateId,
          interviewerId: interview.interviewerId,
          message: `Interview rescheduled to ${new Date(interview.scheduledTime).toLocaleDateString()} at ${new Date(interview.scheduledTime).toLocaleTimeString()}`,
          type: 'INTERVIEW_RESCHEDULED',
          createdAt: new Date().toISOString()
        },
        {
          id: Date.now() + 1,
          interviewerId: interview.interviewerId,
          message: `Interview with candidate rescheduled to ${new Date(interview.scheduledTime).toLocaleDateString()} at ${new Date(interview.scheduledTime).toLocaleTimeString()}`,
          type: 'INTERVIEW_RESCHEDULED',
          createdAt: new Date().toISOString()
        }
      ];
      const newNotifications = [...globalNotifications, ...notifications];
      setGlobalNotifications(newNotifications);
      localStorage.setItem('globalNotifications', JSON.stringify(newNotifications));
    }
  };

  const getInterviewerNotifications = (interviewerId) => {
    return globalNotifications.filter(n => n.interviewerId === interviewerId);
  };

  const updateUser = (userId, userData) => {
    const updatedUsers = globalUsers.map(user => 
      user.id === userId ? { ...user, ...userData } : user
    );
    setGlobalUsers(updatedUsers);
    localStorage.setItem('globalUsers', JSON.stringify(updatedUsers));
  };

  const rejectCandidate = (candidateId) => {
    const updatedCandidates = globalCandidates.map(candidate => 
      candidate.id === candidateId ? { ...candidate, status: 'REJECTED' } : candidate
    );
    setGlobalCandidates(updatedCandidates);
    localStorage.setItem('globalCandidates', JSON.stringify(updatedCandidates));
    
    // Add notifications for candidate and interviewers
    const candidateInterviews = globalInterviews.filter(i => i.candidateId === candidateId);
    const notifications = [
      {
        id: Date.now(),
        candidateId: candidateId,
        message: 'Your application has been rejected',
        type: 'CANDIDATE_REJECTED',
        createdAt: new Date().toISOString()
      }
    ];
    
    candidateInterviews.forEach(interview => {
      notifications.push({
        id: Date.now() + Math.random(),
        interviewerId: interview.interviewerId,
        message: 'Candidate has been rejected by HR',
        type: 'CANDIDATE_REJECTED',
        createdAt: new Date().toISOString()
      });
    });
    
    const newNotifications = [...globalNotifications, ...notifications];
    setGlobalNotifications(newNotifications);
    localStorage.setItem('globalNotifications', JSON.stringify(newNotifications));
  };

  const clearAll = () => {
    setGlobalCandidates([]);
    setGlobalInterviews([]);
    setGlobalFeedback([]);
    setGlobalNotifications([]);
    setGlobalUsers([]);
    localStorage.removeItem('globalCandidates');
    localStorage.removeItem('globalInterviews');
    localStorage.removeItem('globalFeedback');
    localStorage.removeItem('globalNotifications');
    localStorage.removeItem('globalUsers');
  };

  return (
    <AppContext.Provider value={{
      globalCandidates,
      globalInterviews,
      globalFeedback,
      globalNotifications,
      globalUsers,
      addCandidate,
      addInterview,
      addFeedback,
      updateInterview,
      updateUser,
      rejectCandidate,
      getCandidateNotifications,
      getCandidateInterviews,
      getCandidateFeedback,
      getInterviewerNotifications,
      clearAll
    }}>
      {children}
    </AppContext.Provider>
  );
};