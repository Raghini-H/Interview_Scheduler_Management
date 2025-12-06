package com.examly.springapp.controller;

import com.examly.springapp.model.Feedback;
import com.examly.springapp.service.FeedbackService;
import com.examly.springapp.service.InterviewService;
import com.examly.springapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "http://localhost:3000/")
public class FeedbackController {
    
    @Autowired
    private FeedbackService feedbackService;
    
    @Autowired
    private InterviewService interviewService;
    
    @Autowired
    private UserService userService;
    
    @PostMapping
    public ResponseEntity<Feedback> submitFeedback(@RequestBody Map<String, Object> request) {
        try {
            Feedback feedback = new Feedback();
            
            Long interviewId = Long.valueOf(request.get("interviewId").toString());
            Long interviewerId = Long.valueOf(request.get("interviewerId").toString());
            
            feedback.setInterview(interviewService.getInterviewById(interviewId).orElse(null));
            feedback.setInterviewer(userService.getUserById(interviewerId).orElse(null));
            feedback.setTechnicalRating(Integer.valueOf(request.get("technicalRating").toString()));
            feedback.setCommunicationRating(Integer.valueOf(request.get("communicationRating").toString()));
            feedback.setOverallRating(Integer.valueOf(request.get("overallRating").toString()));
            feedback.setComments(request.get("comments").toString());
            
            if (request.containsKey("recommendation")) {
                feedback.setRecommendation(Feedback.Recommendation.valueOf(request.get("recommendation").toString()));
            }
            
            Feedback submittedFeedback = feedbackService.submitFeedback(feedback);
            return ResponseEntity.ok(submittedFeedback);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping
    public ResponseEntity<List<Feedback>> getAllFeedback() {
        List<Feedback> feedback = feedbackService.getAllFeedback();
        return ResponseEntity.ok(feedback);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Feedback> getFeedbackById(@PathVariable Long id) {
        return feedbackService.getFeedbackById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/interview/{interviewId}")
    public ResponseEntity<Feedback> getFeedbackByInterview(@PathVariable Long interviewId) {
        return interviewService.getInterviewById(interviewId)
            .flatMap(interview -> feedbackService.getFeedbackByInterview(interview))
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/interviewer/{interviewerId}")
    public ResponseEntity<List<Feedback>> getFeedbackByInterviewer(@PathVariable Long interviewerId) {
        return userService.getUserById(interviewerId)
            .map(interviewer -> ResponseEntity.ok(feedbackService.getFeedbackByInterviewer(interviewer)))
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Feedback> updateFeedback(@PathVariable Long id, @RequestBody Feedback feedback) {
        try {
            Feedback updatedFeedback = feedbackService.updateFeedback(id, feedback);
            return ResponseEntity.ok(updatedFeedback);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFeedback(@PathVariable Long id) {
        feedbackService.deleteFeedback(id);
        return ResponseEntity.ok().build();
    }
}