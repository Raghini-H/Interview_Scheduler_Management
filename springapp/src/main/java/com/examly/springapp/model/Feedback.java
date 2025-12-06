package com.examly.springapp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "feedback")
public class Feedback {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "interview_id", nullable = false)
    private Interview interview;
    
    @ManyToOne
    @JoinColumn(name = "interviewer_id", nullable = false)
    private User interviewer;
    
    @Column(nullable = false)
    private Integer technicalRating; // 1-5
    
    @Column(nullable = false)
    private Integer communicationRating; // 1-5
    
    @Column(nullable = false)
    private Integer overallRating; // 1-5
    
    @Column(length = 1000)
    private String comments;
    
    @Enumerated(EnumType.STRING)
    private Recommendation recommendation = Recommendation.PENDING;
    
    private LocalDateTime submittedAt = LocalDateTime.now();
    
    public enum Recommendation {
        HIRE, REJECT, MAYBE, PENDING
    }
    
    // Constructors
    public Feedback() {}
    
    public Feedback(Interview interview, User interviewer) {
        this.interview = interview;
        this.interviewer = interviewer;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Interview getInterview() { return interview; }
    public void setInterview(Interview interview) { this.interview = interview; }
    
    public User getInterviewer() { return interviewer; }
    public void setInterviewer(User interviewer) { this.interviewer = interviewer; }
    
    public Integer getTechnicalRating() { return technicalRating; }
    public void setTechnicalRating(Integer technicalRating) { this.technicalRating = technicalRating; }
    
    public Integer getCommunicationRating() { return communicationRating; }
    public void setCommunicationRating(Integer communicationRating) { this.communicationRating = communicationRating; }
    
    public Integer getOverallRating() { return overallRating; }
    public void setOverallRating(Integer overallRating) { this.overallRating = overallRating; }
    
    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }
    
    public Recommendation getRecommendation() { return recommendation; }
    public void setRecommendation(Recommendation recommendation) { this.recommendation = recommendation; }
    
    public LocalDateTime getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(LocalDateTime submittedAt) { this.submittedAt = submittedAt; }
}