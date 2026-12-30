# AI Code Review Assistant

## 1. Introduction
The AI Code Review Assistant is a full-stack web application designed to help developers analyze source code, identify programming errors, and improve code quality.

Manual code review can be time-consuming, especially for beginners. This application simplifies the process by allowing users to write or upload source code and receive automated analysis, issue explanations, and improvement suggestions.

The application supports JavaScript, Python, C, and C++. It provides code quality feedback, issue severity classification, refactoring suggestions, and improved code recommendations.

## 2. Objectives

- Automate the initial code review process.
- Identify programming errors and coding-standard violations.
- Explain detected issues.
- Suggest code improvements and best practices.
- Maintain a history of previous code reviews.
- Provide a user-friendly code analysis platform.

## 3. Technologies and Libraries Used
### Frontend

| Technology | Purpose | Why it is used |
|---|---|---|
| React.js | User interface | Component-based development and dynamic UI |
| Vite | Build tool | Fast development and optimized production builds |
| Tailwind CSS | Styling | Responsive and consistent design |
| Monaco Editor | Code editor | Syntax highlighting and professional editing |
| Lucide React | Icons | Clean interface icons |

### Backend

| Technology | Purpose | Why it is used |
|---|---|---|
| Node.js | Runtime environment | Executes JavaScript on the server |
| Express.js | Backend framework | Creates REST APIs and handles requests |
| MongoDB | Database | Stores user and review information |
| Mongoose | Database integration | Provides schemas and database operations |
| JWT | Authentication | Token-based authentication |
| bcryptjs | Password security | Hashes passwords before storage |

### Code Analysis

| Technology | Purpose |
|---|---|
| ESLint | JavaScript code analysis |
| Pylint | Python code analysis |
| Custom analysis logic | Additional code review suggestions |

The application includes a local fallback review mechanism when the external AI service is unavailable.

## 4. Project Architecture

The application follows a client-server architecture.

```text
                 USER
                   |
                   v
           REACT FRONTEND
                   |
          MONACO CODE EDITOR
                   |
                   v
            EXPRESS REST API
                   |
          AUTHENTICATION MODULE
                   |
                   v
           CODE REVIEW MODULE
                   |
          CODE ANALYSIS TOOLS
             /          \
         ESLint        Pylint
             \          /
                   |
                   v
           REVIEW PROCESSING
                   |
                   v
              MONGODB
                   |
                   v
           REVIEW RESULTS
                   |
                   v
            REACT FRONTEND
```

### Architecture Explanation

**Frontend:** React.js provides the dashboard, login, registration, code editor, review results, history, and settings pages.

**Backend:** Node.js and Express.js handle API requests, authentication, code analysis, and review operations.

**Database:** MongoDB stores user accounts and code review information.

**Code Analysis:** ESLint, Pylint, and custom review logic help identify issues and generate recommendations.

## 5. Features and Modules

### 5.1 Authentication Module
- User registration and login.
- Forgot-password functionality.
- Password hashing.
- JWT-based authentication.

### 5.2 Code Editor Module
- Monaco Editor integration.
- Syntax highlighting.
- JavaScript, Python, C, and C++ support.
- Source code submission.
- File upload support.

### 5.3 Code Analysis Module
- Detects common programming errors.
- Identifies coding-standard violations.
- Classifies issues by severity.
- Provides code quality feedback.

### 5.4 AI Code Review Module
- Review summary.
- Issue explanations.
- Performance recommendations.
- Refactoring suggestions.
- Best practices.
- Improved code suggestions.

### 5.5 Dashboard Module
- Total code reviews.
- Total identified issues.
- Issue severity statistics.
- Application navigation.

### 5.6 Review History Module
- View previous reviews.
- Search reviews.
- Filter by severity.
- View review details.
- Delete reviews.

### 5.7 Settings Module
- Update profile information.
- Change account password.

## 6. Project Screenshots

### 6.1 Login Page

Allows registered users to access the application.

![Login Page](screenshots/login.png)

### 6.2 Code Review Results

Displays the review summary, identified issues, explanations, and improvement recommendations.

![Code Review Results](screenshots/review-results.png)

### 6.3 Review History

Allows users to view, search, filter, and manage previous code reviews.

![Review History](screenshots/review-history.png)

## 7. Working of the Application
1. A new user registers with the application.
2. The user logs in using their credentials.
3. The dashboard displays review statistics.
4. The user selects a programming language.
5. Source code is entered into Monaco Editor or uploaded.
6. The code is submitted to the backend.
7. The backend performs code analysis using the relevant tools and review logic.
8. The application generates a review summary and improvement suggestions.
9. The results are displayed on the frontend.
10. The review is stored in MongoDB.
11. Users can access, search, filter, and delete previous reviews.

## 8. Deployment
The application is deployed using:
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

**Backend URL:** https://ai-code-review-assistant-8qf2.onrender.com/
**Frontend URL:** https://ai-code-review-assistant-sarnali.vercel.app/
**GitHub Repository:** https://github.com/sarnalipaul98/AI-Code-Review-Assistant

## 9. Future Enhancements

- Integrate a reliable hosted AI model for advanced code understanding.
- Add support for more programming languages.
- Improve security vulnerability detection.
- Generate downloadable code review reports.
- Integrate with GitHub repositories.
- Add collaborative code review functionality.

## 10. Conclusion

The AI Code Review Assistant demonstrates how full-stack web development and automated code analysis can simplify the software development process. The application provides a centralized platform for submitting source code, identifying programming issues, understanding errors, and receiving improvement suggestions. Through this project, practical experience was gained in React.js, Node.js, Express.js, MongoDB, REST API development, authentication, code analysis tools, and cloud deployment. Overall, the project provides a useful platform for improving programming practices and understanding the importance of code quality.

