package com.examly.springapp.repository;

import com.examly.springapp.model.Interview;
import com.examly.springapp.model.User;
import com.examly.springapp.model.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {
    List<Interview> findByInterviewer(User interviewer);
    List<Interview> findByCandidate(Candidate candidate);
    List<Interview> findByStatus(Interview.Status status);
    List<Interview> findByScheduledTimeBetween(LocalDateTime start, LocalDateTime end);
}