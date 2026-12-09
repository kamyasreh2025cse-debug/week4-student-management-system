# Student Management System

A full-stack web application developed to manage student records efficiently. The application allows users to add, view, update, delete, and search student information through a clean and responsive interface.

## Live Demo

- **Frontend:** https://week4-student-management-system.vercel.app/.
- **Backend API:** https://week4-student-management-system.onrender.com/api/students

## Technologies Used

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MySQL

**Deployment & Tools**
- Vercel
- Render
- Railway
- Git and GitHub
- Postman
- MySQL Workbench

## Features

- Add new student records.
- View all student records.
- Update existing student details.
- Delete student records.
- Search students by name or roll number.
- Store student information in a MySQL database.
- Connect frontend and backend through REST APIs.

## Student Information

Each student record contains:

- Student ID
- Student Name
- Roll Number
- Department
- Email Address

## Project Structure

```text
student-management-system/
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── database.sql
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── index.html
    └── package.json
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | View students |
| POST | /api/students | Add student |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack applications.
- Developing REST APIs using Express.js.
- Connecting Node.js with MySQL.
- Performing CRUD operations.
- Testing APIs using Postman.
- Deploying frontend and backend applications.

## Author

**Kamyasre**

Computer Science and Engineering Student

