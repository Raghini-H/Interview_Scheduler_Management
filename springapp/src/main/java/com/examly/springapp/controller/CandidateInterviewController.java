package com.examly.springapp.controller;

import com.examly.springapp.model.Interview;
import com.examly.springapp.model.Feedback;
import com.examly.springapp.service.InterviewService;
import com.examly.springapp.service.FeedbackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/candidate")
@CrossOrigin(origins = "http://localhost:3000/")
public class CandidateInterviewController {
    
    @Autowired
    private InterviewService interviewService;
    
    @Autowired
    private FeedbackService feedbackService;
    
    @GetMapping("/{candidateId}/interviews")
    public ResponseEntity<List<Interview>> getCandidateInterviews(@PathVariable Long candidateId) {
        // Mock data for demo
        return ResponseEntity.ok(List.of());
    }
    
    @GetMapping("/{candidateId}/feedback")
    public ResponseEntity<List<Feedback>> getCandidateFeedback(@PathVariable Long candidateId) {
        // Mock data for demo
        return ResponseEntity.ok(List.of());
    }
    
    @GetMapping("/{candidateId}/notifications")
    public ResponseEntity<List<Map<String, Object>>> getCandidateNotifications(@PathVariable Long candidateId) {
        // Mock notifications
        return ResponseEntity.ok(List.of(
            Map.of("id", 1, "message", "Interview scheduled", "type", "INFO", "createdAt", "2024-01-12")
        ));
    }
}