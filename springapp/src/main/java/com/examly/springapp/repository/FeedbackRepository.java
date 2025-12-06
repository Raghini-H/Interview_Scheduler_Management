package com.examly.springapp.repository;

import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.Interview;
import com.examly.springapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    Optional<Feedback> findByInterview(Interview interview);
    List<Feedback> findByInterviewer(User interviewer);
    List<Feedback> findByRecommendation(Feedback.Recommendation recommendation);
}