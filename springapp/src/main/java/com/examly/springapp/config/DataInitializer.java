package com.examly.springapp.config;

import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        createDemoUsers();
    }
    
    private void createDemoUsers() {
        createUser("admin@demo.com", "Admin123!", "Admin User", User.Role.ADMIN, "IT", "EMP001");
        createUser("hr@demo.com", "Hr123!", "HR Manager", User.Role.HR_MANAGER, "HR", "EMP002");
        createUser("recruiter@demo.com", "Recruiter123!", "Recruiter User", User.Role.RECRUITER, "HR", "EMP003");
        createUser("interviewer@demo.com", "Interviewer123!", "Interviewer User", User.Role.INTERVIEWER, "Engineering", "EMP004");
        createUser("candidate@demo.com", "Candidate123!", "Candidate User", User.Role.CANDIDATE, null, null);
    }
    
    private void createUser(String email, String password, String fullName, User.Role role, String department, String employeeId) {
        if (!userRepository.existsByEmail(email)) {
            User user = new User();
            user.setEmail(email);
            user.setPassword(passwordEncoder.encode(password));
            user.setFullName(fullName);
            user.setRole(role);
            user.setDepartment(department);
            user.setEmployeeId(employeeId);
            userRepository.save(user);
            System.out.println("Created demo user: " + email + " / " + password);
        }
    }
}