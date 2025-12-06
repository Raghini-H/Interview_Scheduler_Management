package com.examly.springapp.service;

import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.Interview;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class FeedbackService {
    
    @Autowired
    private FeedbackRepository feedbackRepository;
    
    public Feedback submitFeedback(Feedback feedback) {
        return feedbackRepository.save(feedback);
    }
    
    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAll();
    }
    
    public Optional<Feedback> getFeedbackById(Long id) {
        return feedbackRepository.findById(id);
    }
    
    public Optional<Feedback> getFeedbackByInterview(Interview interview) {
        return feedbackRepository.findByInterview(interview);
    }
    
    public List<Feedback> getFeedbackByInterviewer(User interviewer) {
        return feedbackRepository.findByInterviewer(interviewer);
    }
    
    public List<Feedback> getFeedbackByRecommendation(Feedback.Recommendation recommendation) {
        return feedbackRepository.findByRecommendation(recommendation);
    }
    
    public Feedback updateFeedback(Long id, Feedback feedbackDetails) {
        Feedback feedback = feedbackRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Feedback not found"));
        
        feedback.setTechnicalRating(feedbackDetails.getTechnicalRating());
        feedback.setCommunicationRating(feedbackDetails.getCommunicationRating());
        feedback.setOverallRating(feedbackDetails.getOverallRating());
        feedback.setComments(feedbackDetails.getComments());
        feedback.setRecommendation(feedbackDetails.getRecommendation());
        
        return feedbackRepository.save(feedback);
    }
    
    public void deleteFeedback(Long id) {
        feedbackRepository.deleteById(id);
    }
}