// Mock API for demo purposes when backend is not available
const mockUsers = {
  'admin@demo.com': { id: 1, email: 'admin@demo.com', password: 'Admin123!', fullName: 'Admin User', role: 'ADMIN', department: 'Administration' },
  'hr@demo.com': { id: 2, email: 'hr@demo.com', password: 'Hr123!', fullName: 'HR Manager', role: 'HR_MANAGER', department: 'Human Resources' },
  'recruiter@demo.com': { id: 3, email: 'recruiter@demo.com', password: 'Recruiter123!', fullName: 'Recruiter', role: 'RECRUITER', department: 'Recruitment' },
  'interviewer@demo.com': { id: 4, email: 'interviewer@demo.com', password: 'Interviewer123!', fullName: 'Interviewer', role: 'INTERVIEWER', department: 'Engineering' },
  'candidate@demo.com': { id: 5, email: 'candidate@demo.com', password: 'Candidate123!', fullName: 'Candidate', role: 'CANDIDATE', department: null }
};

export const mockAuthAPI = {
  login: (credentials) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers[credentials.email];
        if (!user) {
          reject(new Error('User not found. Please register first.'));
          return;
        }
        if (user.password !== credentials.password) {
          reject(new Error('Invalid password'));
          return;
        }
        const { password, ...userWithoutPassword } = user;
        resolve({
          data: {
            token: 'mock-token-' + Date.now(),
            user: userWithoutPassword
          }
        });
      }, 500);
    });
  },
  
  register: (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            message: 'User registered successfully',
            user: { ...userData, id: Date.now() }
          }
        });
      }, 500);
    });
  }
};