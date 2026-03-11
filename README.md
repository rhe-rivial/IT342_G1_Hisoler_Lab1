**Project description**

This project is a simple authentication system that allows users to:

• Register a new account
• Log in using their credentials
• View their profile/dashboard after logging in

The system is built using a Spring Boot backend and a React web frontend.
Authentication is handled through email and password validation.

Currently, logout is handled on the frontend by clearing stored user data.

**Technologies used**

***Backend***

• Java 17 (or your version)
• Maven
• Spring Boot
• Spring Web
• Spring Data JPA
• Spring Security
• Hibernate
• MySQL (uses Workbench)
• MySQL Driver

***Web App***

• React
• Fetch API (for HTTP requests)
• React Router

**Steps to run backend**
Open the project in VS Code.

Make sure MySQL is running.

*Update application.properties:*

spring.datasource.url=jdbc:mysql://localhost:3306/your_database
spring.datasource.username=root
spring.datasource.password=your_password

*Sample application.properties:*

spring.datasource.url=jdbc:mysql://localhost:3306/authdb
spring.datasource.username=root
spring.datasource.password=123456

**Steps to run web app**
*Navigate to frontend folder:*

cd frontend

*Install dependencies:*

npm install

*Start the app:*

npm start

*Web app runs at:*

http://localhost:3000

***(Make sure backend is running before logging in or registering.)***

**Steps to run mobile app**

1. Open Android Studio
2. Click Open Project
3. Select the mobile folder inside the repository

Android Studio will automatically sync Gradle dependencies.

*Make sure the backend server is running*

The mobile app connects to the backend API.

*Start the backend first*

1. Follow steps for backend

Backend runs at:

http://localhost:8080

The Android emulator accesses it using:

http://10.0.2.2:8080

*Start an Android emulator*

1. Open Device Manager in Android Studio
2. Start a virtual device (Pixel API 34 recommended)
3. Click the Run ▶ button in Android Studio.

The app will install on the emulator and launch automatically.

**List of API endpoints**

*Authentication Endpoints*
1. Register User
POST /api/auth/register
2. Login User
POST /api/auth/login
3. Get Current User
GET /api/user/me
