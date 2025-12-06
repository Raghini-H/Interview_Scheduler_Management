package com.examly.springapp.service;

import com.examly.springapp.model.Candidate;
import com.examly.springapp.repository.CandidateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CandidateService {
    
    @Autowired
    private CandidateRepository candidateRepository;
    
    public Candidate createCandidate(Candidate candidate) {
        if (candidateRepository.existsByEmail(candidate.getEmail())) {
            throw new RuntimeException("Candidate with this email already exists");
        }
        return candidateRepository.save(candidate);
    }
    
    public List<Candidate> getAllCandidates() {
        return candidateRepository.findAll();
    }
    
    public Optional<Candidate> getCandidateById(Long id) {
        return candidateRepository.findById(id);
    }
    
    public Optional<Candidate> getCandidateByEmail(String email) {
        return candidateRepository.findByEmail(email);
    }
    
    public List<Candidate> getCandidatesByStatus(Candidate.Status status) {
        return candidateRepository.findByStatus(status);
    }
    
    public List<Candidate> searchCandidatesByPosition(String position) {
        return candidateRepository.findByPositionContainingIgnoreCase(position);
    }
    
    public Candidate updateCandidate(Long id, Candidate candidateDetails) {
        Candidate candidate = candidateRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Candidate not found"));
        
        candidate.setFullName(candidateDetails.getFullName());
        candidate.setEmail(candidateDetails.getEmail());
        candidate.setPhone(candidateDetails.getPhone());
        candidate.setPosition(candidateDetails.getPosition());
        candidate.setExperience(candidateDetails.getExperience());
        candidate.setSkills(candidateDetails.getSkills());
        candidate.setStatus(candidateDetails.getStatus());
        candidate.setResumeUrl(candidateDetails.getResumeUrl());
        
        return candidateRepository.save(candidate);
    }
    
    public void deleteCandidate(Long id) {
        candidateRepository.deleteById(id);
    }
}