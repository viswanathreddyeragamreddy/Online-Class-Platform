Full-Stack Course Platform

A minimal full-stack course platform with Admin and Student portals built using React, Node.js, Express, PostgreSQL, and JWT authentication.

🚀 Features
👨‍💼 Admin Portal

Admin Registration & Login

Create / Update / Delete Courses

View all courses

👨‍🎓 Student Portal

Student Registration & Login

Browse courses

Enroll in courses

Add / Remove favourite courses

View enrolled & favourite courses

🛠 Tech Stack
Frontend

React.js

React Router

Axios

Vercel (Deployment)

Backend

Node.js

Express.js

PostgreSQL (pg)

JWT Authentication

bcrypt (password hashing)

express-validator (validation)

Render (Deployment)

🗂️ Project Structure
root/
│── backend/
│── frontend/
│── README.md

Backend
backend/
│── middleware/
│── routes/
│── app.js
│── server.js

Frontend
frontend/
│── src/
│── pages/
│── components/
│── context/
│── api/
│── App.js
│── index.js

🧩 Database Schema
CREATE TABLE users (
  user_id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role VARCHAR(20) DEFAULT 'student',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
  course_id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  level VARCHAR(20),
  created_by INT REFERENCES users(user_id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE enrollments (
  enrollment_id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(user_id) ON DELETE CASCADE,
  course_id INT REFERENCES courses(course_id) ON DELETE CASCADE,
  UNIQUE(user_id, course_id)
);

CREATE TABLE favourites (
  favourite_id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(user_id) ON DELETE CASCADE,
  course_id INT REFERENCES courses(course_id) ON DELETE CASCADE,
  UNIQUE(user_id, course_id)
);

🔐 Authentication & Roles

JWT-based authentication

Role-based access control:

admin

student

🔗 API Endpoints (Summary)
Auth

POST /api/auth/register

POST /api/auth/login

Courses

GET /api/courses

POST /api/courses (Admin)

PUT /api/courses/:id (Admin)

DELETE /api/courses/:id (Admin)

Enrollments

POST /api/enrollments/:courseId

GET /api/enrollments/my

Favourites

POST /api/favourites/:courseId

DELETE /api/favourites/:courseId

GET /api/favourites/my

🌍 Deployment Guide
🔹 Backend Deployment (Render)
1️⃣ Push Backend to GitHub
backend/

2️⃣ Create PostgreSQL on Render

Go to Render Dashboard

Create PostgreSQL

Copy:

Host

Database

User

Password

Port

3️⃣ Create Web Service (Backend)

New → Web Service

Connect GitHub repo

Root directory: backend

Build Command:

npm install


Start Command:

node server.js

4️⃣ Environment Variables (Render)
PORT=5000
DATABASE_URL=postgresql://user:password@host:port/dbname
JWT_SECRET=your_secret_key

5️⃣ Update server.js
app.listen(process.env.PORT || 5000);


✅ Backend URL example:

https://course-backend.onrender.com

🔹 Frontend Deployment (Vercel)
1️⃣ Update Axios Base URL
baseURL: "https://course-backend.onrender.com/api"

2️⃣ Push Frontend to GitHub
frontend/

3️⃣ Deploy on Vercel

New Project → Import GitHub repo

Framework: React

Root Directory: frontend

Build Command:

npm run build


Output Directory:

dist / build

4️⃣ Add Environment Variable (Optional)
VITE_API_URL=https://course-backend.onrender.com/api

✅ Live URLs (Example)

Frontend:
🔗 https://course-platform.vercel.app

Backend:
🔗 https://course-backend.onrender.com

🧪 Sample Credentials
Admin
email: admin@test.com
password: Pass@123

Student
email: student@test.com
password: Pass@123
