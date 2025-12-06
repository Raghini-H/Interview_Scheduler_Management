# Interview Scheduling & Feedback Application

A comprehensive web application for managing interview processes, candidate tracking, and feedback collection built with Spring Boot and React.

## 🚀 Features

### Core Functionality
- **User Authentication & Authorization**: JWT-based authentication with role-based access control
- **Candidate Management**: Complete CRUD operations for candidate profiles
- **Interview Scheduling**: Schedule, reschedule, and manage interviews
- **Feedback System**: Comprehensive feedback collection with ratings and recommendations
- **Dashboard Analytics**: Real-time statistics and insights
- **Role-Based Access**: Different permissions for different user types

### User Roles
- **Admin**: Full system access and user management
- **HR Manager**: Interview oversight and candidate management
- **Recruiter**: Candidate sourcing and application management
- **Interviewer**: Interview participation and feedback submission
- **Candidate**: Profile management and interview scheduling

## 🛠️ Technology Stack

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.2.0
- **Security**: Spring Security with JWT authentication
- **Database**: H2 in-memory database (JPA/Hibernate)
- **API**: RESTful APIs with CORS support
- **Build Tool**: Maven

### Frontend (React)
- **Framework**: React 18.2.0
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Inline CSS with responsive design
- **Build Tool**: Create React App

## 📁 Project Structure

```
workspace/
├── springapp/                 # Backend Spring Boot application
│   ├── src/main/java/com/examly/springapp/
│   │   ├── model/            # Entity classes (User, Candidate, Interview, Feedback)
│   │   ├── repository/       # Data access layer
│   │   ├── service/          # Business logic
│   │   ├── controller/       # REST controllers
│   │   ├── security/         # JWT utilities and filters
│   │   └── config/           # Security and data configuration
│   └── pom.xml              # Maven dependencies
├── reactapp/                 # Frontend React application
│   ├── src/
│   │   ├── components/       # Reusable components (Navbar, ProtectedRoute)
│   │   ├── pages/           # Page components (Login, Dashboard, etc.)
│   │   ├── services/        # API services
│   │   └── utils/           # Utility functions (auth)
│   └── package.json         # NPM dependencies
├── start-backend.sh          # Backend startup script
├── start-frontend.sh         # Frontend startup script
└── README.md                # This file
```

## 🚀 Quick Start

### Prerequisites
- **Java 17+** (for Spring Boot)
- **Node.js 16+** (for React)
- **Maven 3.6+** (for building backend)

### Running the Application

#### Option 1: Using Startup Scripts (Recommended)

1. **Start Backend** (Port 8080):
   ```bash
   ./start-backend.sh
   ```

2. **Start Frontend** (Port 3000):
   ```bash
   ./start-frontend.sh
   ```

#### Option 2: Manual Setup

**Backend:**
```bash
cd springapp
./mvnw spring-boot:run
```

**Frontend:**
```bash
cd reactapp
npm install
npm start
```

### 🌐 Access Points
- **Frontend Application**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **H2 Database Console**: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:testdb`
  - Username: `sa`
  - Password: `password`

## 👥 Default Test Users

The application automatically creates default users on startup:

| Role | Email | Password | Description |
|------|-------|----------|-------------|
| Admin | admin@example.com | admin123 | Full system access |
| HR Manager | hr@example.com | hr123 | Interview oversight |
| Interviewer | interviewer@example.com | int123 | Conduct interviews |
| Recruiter | recruiter@example.com | rec123 | Manage candidates |

## 📋 Sample Data

The application also creates sample candidates:
- **John Doe** - Software Engineer (john.doe@email.com)
- **Jane Smith** - Frontend Developer (jane.smith@email.com)

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Users
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `GET /api/users/role/{role}` - Get users by role
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Candidates
- `GET /api/candidates` - Get all candidates
- `POST /api/candidates` - Create candidate
- `GET /api/candidates/{id}` - Get candidate by ID
- `PUT /api/candidates/{id}` - Update candidate
- `DELETE /api/candidates/{id}` - Delete candidate
- `GET /api/candidates/status/{status}` - Get candidates by status
- `GET /api/candidates/search?position={position}` - Search candidates

### Interviews
- `GET /api/interviews` - Get all interviews
- `POST /api/interviews` - Schedule interview
- `GET /api/interviews/{id}` - Get interview by ID
- `PUT /api/interviews/{id}` - Update interview
- `DELETE /api/interviews/{id}` - Delete interview
- `GET /api/interviews/interviewer/{id}` - Get interviews by interviewer
- `GET /api/interviews/candidate/{id}` - Get interviews by candidate

### Feedback
- `GET /api/feedback` - Get all feedback
- `POST /api/feedback` - Submit feedback
- `GET /api/feedback/{id}` - Get feedback by ID
- `PUT /api/feedback/{id}` - Update feedback
- `DELETE /api/feedback/{id}` - Delete feedback
- `GET /api/feedback/interview/{id}` - Get feedback by interview
- `GET /api/feedback/interviewer/{id}` - Get feedback by interviewer

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access Control**: Different permissions for different user roles
- **Password Encryption**: BCrypt password hashing
- **CORS Configuration**: Secure cross-origin requests
- **Request Filtering**: JWT token validation on protected endpoints

## 💾 Database Schema

### Users Table
- ID, Email, Password, Full Name, Role, Department, Employee ID, Created At

### Candidates Table
- ID, Full Name, Email, Phone, Position, Experience, Skills, Status, Resume URL, Applied At

### Interviews Table
- ID, Candidate ID, Interviewer ID, Scheduled Time, Duration, Type, Status, Meeting Link, Location, Notes, Created At

### Feedback Table
- ID, Interview ID, Interviewer ID, Technical Rating, Communication Rating, Overall Rating, Comments, Recommendation, Submitted At

## 🎨 Frontend Features

- **Responsive Design**: Works on desktop and mobile devices
- **Protected Routes**: Authentication-based navigation
- **Real-time Dashboard**: Live statistics and recent interviews
- **Form Validation**: Client-side validation with error handling
- **Intuitive UI**: Clean and user-friendly interface
- **Role-based Navigation**: Different views for different user roles

## 🧪 Testing

### Backend Testing
```bash
cd springapp
./mvnw test
```

### Frontend Testing
```bash
cd reactapp
npm test
```

## 🚀 Deployment

### Production Build

**Backend:**
```bash
cd springapp
./mvnw clean package
# JAR file will be in target/ directory
```

**Frontend:**
```bash
cd reactapp
npm run build
# Build files will be in build/ directory
```

## 🔧 Development

### Backend Development
- Uses Spring Boot DevTools for hot reloading
- H2 console available for database inspection
- Comprehensive logging for debugging

### Frontend Development
- Hot reloading with Create React App
- Component-based architecture
- Centralized API service layer

## 📝 Usage Guide

1. **Login**: Use one of the default accounts or register a new one
2. **Dashboard**: View system statistics and recent activities
3. **Candidates**: Add, edit, and manage candidate profiles
4. **Interviews**: Schedule and manage interviews with candidates
5. **Feedback**: Submit and review interview feedback

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Port Already in Use**:
   - Backend: Change port in `application.properties`
   - Frontend: Set `PORT=3001` environment variable

2. **Database Connection Issues**:
   - Check H2 console at http://localhost:8080/h2-console
   - Verify JDBC URL: `jdbc:h2:mem:testdb`

3. **CORS Issues**:
   - Ensure frontend runs on http://localhost:3000
   - Check CORS configuration in SecurityConfig.java

4. **JWT Token Issues**:
   - Check token expiration (24 hours by default)
   - Clear browser localStorage and login again

### Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ using Spring Boot and React**