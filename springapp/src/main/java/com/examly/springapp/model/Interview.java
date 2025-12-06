package com.examly.springapp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "interviews")
public class Interview {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "candidate_id", nullable = false)
    private Candidate candidate;
    
    @ManyToOne
    @JoinColumn(name = "interviewer_id", nullable = false)
    private User interviewer;
    
    @Column(nullable = false)
    private LocalDateTime scheduledTime;
    
    private Integer duration = 60; // minutes
    
    @Enumerated(EnumType.STRING)
    private Type type = Type.TECHNICAL;
    
    @Enumerated(EnumType.STRING)
    private Status status = Status.SCHEDULED;
    
    private String meetingLink;
    private String location;
    private String notes;
    private LocalDateTime createdAt = LocalDateTime.now();
    
    public enum Type {
        TECHNICAL, HR, BEHAVIORAL, FINAL
    }
    
    public enum Status {
        SCHEDULED, COMPLETED, CANCELLED, RESCHEDULED
    }
    
    // Constructors
    public Interview() {}
    
    public Interview(Candidate candidate, User interviewer, LocalDateTime scheduledTime) {
        this.candidate = candidate;
        this.interviewer = interviewer;
        this.scheduledTime = scheduledTime;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Candidate getCandidate() { return candidate; }
    public void setCandidate(Candidate candidate) { this.candidate = candidate; }
    
    public User getInterviewer() { return interviewer; }
    public void setInterviewer(User interviewer) { this.interviewer = interviewer; }
    
    public LocalDateTime getScheduledTime() { return scheduledTime; }
    public void setScheduledTime(LocalDateTime scheduledTime) { this.scheduledTime = scheduledTime; }
    
    public Integer getDuration() { return duration; }
    public void setDuration(Integer duration) { this.duration = duration; }
    
    public Type getType() { return type; }
    public void setType(Type type) { this.type = type; }
    
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }
    
    public String getMeetingLink() { return meetingLink; }
    public void setMeetingLink(String meetingLink) { this.meetingLink = meetingLink; }
    
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}