package com.examly.springapp.controller;

import com.examly.springapp.model.Interview;
import com.examly.springapp.service.InterviewService;
import com.examly.springapp.service.UserService;
import com.examly.springapp.service.CandidateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/interviews")
@CrossOrigin(origins = "http://localhost:3000/")
public class InterviewController {
    
    @Autowired
    private InterviewService interviewService;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private CandidateService candidateService;
    
    @PostMapping
    public ResponseEntity<Interview> scheduleInterview(@RequestBody Map<String, Object> request) {
        try {
            Interview interview = new Interview();
            
            Long candidateId = Long.valueOf(request.get("candidateId").toString());
            Long interviewerId = Long.valueOf(request.get("interviewerId").toString());
            
            interview.setCandidate(candidateService.getCandidateById(candidateId).orElse(null));
            interview.setInterviewer(userService.getUserById(interviewerId).orElse(null));
            interview.setScheduledTime(LocalDateTime.parse(request.get("scheduledTime").toString()));
            
            if (request.containsKey("duration")) {
                interview.setDuration(Integer.valueOf(request.get("duration").toString()));
            }
            if (request.containsKey("type")) {
                interview.setType(Interview.Type.valueOf(request.get("type").toString()));
            }
            if (request.containsKey("meetingLink")) {
                interview.setMeetingLink(request.get("meetingLink").toString());
            }
            if (request.containsKey("location")) {
                interview.setLocation(request.get("location").toString());
            }
            if (request.containsKey("notes")) {
                interview.setNotes(request.get("notes").toString());
            }
            
            Interview scheduledInterview = interviewService.scheduleInterview(interview);
            return ResponseEntity.ok(scheduledInterview);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping
    public ResponseEntity<List<Interview>> getAllInterviews() {
        List<Interview> interviews = interviewService.getAllInterviews();
        return ResponseEntity.ok(interviews);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Interview> getInterviewById(@PathVariable Long id) {
        return interviewService.getInterviewById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/interviewer/{interviewerId}")
    public ResponseEntity<List<Interview>> getInterviewsByInterviewer(@PathVariable Long interviewerId) {
        return userService.getUserById(interviewerId)
            .map(interviewer -> ResponseEntity.ok(interviewService.getInterviewsByInterviewer(interviewer)))
            .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/candidate/{candidateId}")
    public ResponseEntity<List<Interview>> getInterviewsByCandidate(@PathVariable Long candidateId) {
        return candidateService.getCandidateById(candidateId)
            .map(candidate -> ResponseEntity.ok(interviewService.getInterviewsByCandidate(candidate)))
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Interview> updateInterview(@PathVariable Long id, @RequestBody Interview interview) {
        try {
            Interview updatedInterview = interviewService.updateInterview(id, interview);
            return ResponseEntity.ok(updatedInterview);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInterview(@PathVariable Long id) {
        interviewService.deleteInterview(id);
        return ResponseEntity.ok().build();
    }
}