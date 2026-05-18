# 🚀 Task Management API (Backend Intern Assignment)

A scalable, secure REST API built with the MERN stack (MongoDB, Express.js, React, Node.js). This project includes Role-Based Access Control (RBAC), secure HTTP-Only cookie authentication, and a supportive React frontend dashboard.

## ✨ Features
- **Authentication:** Secure user registration and login using JWTs stored in HTTP-Only cookies.
- **Role-Based Access Control:** `admin` and `user` roles with distinct privileges.
- **CRUD Operations:** Complete API to manage Tasks (Create, Read, Update, Delete).
- **Security:** Password hashing (`bcryptjs`), XSS protection (HTTP-Only cookies), and CORS configuration.
- **Supportive UI:** A React dashboard to test all APIs visually.

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Frontend:** React.js, React Router, Axios

## ⚙️ Local Setup Instructions

1. **Clone the repository**
   ```bash
   git clone git remote add origin https://github.com/Namrata2309/PrimeTradeAssignment.git
   
   cd backend
   npm install

   *Create a `.env` file in the `/server` directory:*
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key

Start the server
   npm run dev


//Frontend
   cd frontend
npm install
npm start

## 📡 API Endpoints (v1)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Public | Register a new user (returns HTTP-Only cookie) |
| `POST` | `/api/v1/auth/login` | Public | Authenticate user & get cookie |
| `GET` | `/api/v1/auth/logout` | Public | Clear the authentication cookie |
| `POST` | `/api/v1/tasks` | Private | Create a new task |
| `GET` | `/api/v1/tasks` | Private | Get tasks (User gets own, Admin gets all) |
| `PUT` | `/api/v1/tasks/:id` | Private/Admin | Update task status |
| `DELETE` | `/api/v1/tasks/:id` | Private/Admin | Delete a task |

## 📈 Scalability & Architecture Strategy
To ensure this application can handle increased load and complexity, the following architectural decisions were made:
- **Modular Monolith:** The backend is organized by domain (routes, controllers, models) allowing for easy extraction into **Microservices** (e.g., separating Auth from Task Management) as the team grows.
- **Stateless Authentication:** Using JWTs removes the need for server-side session storage, allowing the backend to scale horizontally behind a Load Balancer seamlessly.
- **Database Scaling:** MongoDB's flexible schema allows for rapid iteration, and its native sharding capabilities ensure database performance remains high under heavy read/write loads. 
- **Future Improvements:** For a production deployment, I would implement **Redis** to cache frequent, read-heavy queries (like fetching the global task list for admins) and **Docker** to containerize the application for consistent deployment environments.