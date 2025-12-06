# Interview Scheduling & Feedback Application - Setup Guide

## Quick Start

### 1. Start the Backend (Spring Boot)
```bash
cd /home/coder/project/workspace
./start-backend.sh
```
The backend will start on **http://localhost:8080**

### 2. Start the Frontend (React)
```bash
cd /home/coder/project/workspace
./start-frontend.sh
```
The frontend will start on **http://localhost:3000**

## Default Login Credentials

| Role | Email | Password | Description |
|------|-------|----------|-------------|
| Admin | admin@example.com | admin123 | Full system access |
| HR Manager | hr@example.com | hr123 | Interview oversight |
| Interviewer | interviewer@example.com | int123 | Interview participation |
| Recruiter | recruiter@example.com | rec123 | Candidate management |

## Application Features

### 1. Authentication & Authorization
- JWT-based secure authentication
- Role-based access control (RBAC)
- User registration and login

### 2. Dashboard
- Real-time statistics
- Recent interviews overview
- Key performance indicators

### 3. Candidate Management
- Add, edit, delete candidates
- Track application status
- Search and filter capabilities

### 4. Interview Scheduling
- Schedule interviews with candidates
- Assign interviewers
- Set meeting details and notes
- Calendar integration ready

### 5. Feedback System
- Submit interview feedback
- Rating system (1-5 scale)
- Recommendation tracking
- Comments and evaluation

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Candidates
- `GET /api/candidates` - Get all candidates
- `POST /api/candidates` - Create candidate
- `PUT /api/candidates/{id}` - Update candidate
- `DELETE /api/candidates/{id}` - Delete candidate

### Interviews
- `GET /api/interviews` - Get all interviews
- `POST /api/interviews` - Schedule interview
- `PUT /api/interviews/{id}` - Update interview
- `DELETE /api/interviews/{id}` - Delete interview

### Feedback
- `GET /api/feedback` - Get all feedback
- `POST /api/feedback` - Submit feedback
- `PUT /api/feedback/{id}` - Update feedback
- `DELETE /api/feedback/{id}` - Delete feedback

## Database Access

H2 Database Console: **http://localhost:8080/h2-console**
- JDBC URL: `jdbc:h2:mem:testdb`
- Username: `sa`
- Password: `password`

## Troubleshooting

### Backend Issues
1. Ensure Java 17+ is installed
2. Check if port 8080 is available
3. Verify Maven dependencies are downloaded

### Frontend Issues
1. Ensure Node.js 16+ is installed
2. Check if port 3000 is available
3. Run `npm install` in reactapp directory

### Common Solutions
- Clear browser cache
- Restart both backend and frontend
- Check console logs for errors

## Development

### Backend Development
```bash
cd springapp
./mvnw spring-boot:run
```

### Frontend Development
```bash
cd reactapp
npm start
```

### Testing
- Backend: `./mvnw test`
- Frontend: `npm test`

## Production Deployment

### Backend
```bash
cd springapp
./mvnw clean package
java -jar target/springapp-0.0.1-SNAPSHOT.jar
```

### Frontend
```bash
cd reactapp
npm run build
# Serve the build folder with a web server
```

## Support

For issues or questions:
1. Check the console logs
2. Verify all dependencies are installed
3. Ensure both services are running
4. Check network connectivity between frontend and backend