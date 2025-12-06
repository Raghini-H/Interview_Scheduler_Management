package com.examly.springapp.service;

import com.examly.springapp.model.Interview;
import com.examly.springapp.model.User;
import com.examly.springapp.model.Candidate;
import com.examly.springapp.repository.InterviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class InterviewService {
    
    @Autowired
    private InterviewRepository interviewRepository;
    
    public Interview scheduleInterview(Interview interview) {
        return interviewRepository.save(interview);
    }
    
    public List<Interview> getAllInterviews() {
        return interviewRepository.findAll();
    }
    
    public Optional<Interview> getInterviewById(Long id) {
        return interviewRepository.findById(id);
    }
    
    public List<Interview> getInterviewsByInterviewer(User interviewer) {
        return interviewRepository.findByInterviewer(interviewer);
    }
    
    public List<Interview> getInterviewsByCandidate(Candidate candidate) {
        return interviewRepository.findByCandidate(candidate);
    }
    
    public List<Interview> getInterviewsByStatus(Interview.Status status) {
        return interviewRepository.findByStatus(status);
    }
    
    public List<Interview> getInterviewsByDateRange(LocalDateTime start, LocalDateTime end) {
        return interviewRepository.findByScheduledTimeBetween(start, end);
    }
    
    public Interview updateInterview(Long id, Interview interviewDetails) {
        Interview interview = interviewRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Interview not found"));
        
        interview.setScheduledTime(interviewDetails.getScheduledTime());
        interview.setDuration(interviewDetails.getDuration());
        interview.setType(interviewDetails.getType());
        interview.setStatus(interviewDetails.getStatus());
        interview.setMeetingLink(interviewDetails.getMeetingLink());
        interview.setLocation(interviewDetails.getLocation());
        interview.setNotes(interviewDetails.getNotes());
        
        return interviewRepository.save(interview);
    }
    
    public void deleteInterview(Long id) {
        interviewRepository.deleteById(id);
    }
}