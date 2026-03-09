# Task Manager App (Full Stack)

## 📌 Project Overview

The **Task Manager App** is a simple full-stack web application that allows users to register, log in, and manage their tasks. The application uses **session-based authentication** and stores data in **JSON files** instead of a database for simplicity.

Users can:

* Create an account
* Log in securely using sessions
* Add tasks with priority levels
* View their tasks in a dashboard
* Update or delete tasks
* Log out of the system


# Tech Stack

### Frontend

* HTML
* CSS
* JavaScript (Fetch API)

### Backend

* Node.js
* Express.js
* express-session

### Storage

* JSON File Storage (`users.json`, `tasks.json`)


# Project Structure

task-manager-app
│
├── backend
│   ├── data
│   │   ├── users.json
│   │   └── tasks.json
│   │
│   ├── routes
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── middleware
│   │   └── authMiddleware.js
│   │
│   ├── utils
│   │   └── fileHandler.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── index.html
│   ├── dashboard.html
│   ├── script.js
│   └── style.css
│
└── README.md


# Installation & Setup

## 1️⃣ Clone the Repository
git clone https://github.com/ferdicriuz/task-manager-app.git
cd task-manager-app


## 2️⃣ Install Backend Dependencies

Navigate to the backend folder:

```bash
cd backend
npm install
```

---

## 3️⃣ Start the Backend Server

```bash
node server.js
```

Server will run on:

```
http://localhost:5000
```

---

## 4️⃣ Run the Frontend

Open the frontend folder and launch:

```
index.html
```

Recommended: use **VS Code Live Server**

Right click:

```
index.html → Open with Live Server
```

---

# Authentication System

This project uses **Session-Based Authentication**.

Flow:

1. User logs in with username and password
2. Server validates credentials
3. A session is created using **express-session**
4. A session ID cookie is stored in the browser
5. Protected routes verify the session before allowing access

---

# 📌 API Routes

### Authentication Routes

| Method | Route     | Description         |
| ------ | --------- | ------------------- |
| POST   | `/signup` | Register a new user |
| POST   | `/login`  | Login user          |
| POST   | `/logout` | Logout user         |

---

### Task Routes (Protected)

| Method | Route        | Description        |
| ------ | ------------ | ------------------ |
| GET    | `/tasks`     | Get all user tasks |
| POST   | `/tasks`     | Create a new task  |
| PUT    | `/tasks/:id` | Update a task      |
| DELETE | `/tasks/:id` | Delete a task      |

---

# Task Features

Each task includes:

* Task title
* Priority level
* User ID

### Priority Levels

| Priority | Color     |
| -------- | --------- |
| Low      | 🟢 Green  |
| Medium   | 🟠 Orange |
| High     | 🔴 Red    |

Tasks are displayed dynamically on the **dashboard page**.

---

# Data Storage

Instead of using a database, this project uses **JSON file storage**.

Files used:

```
backend/users.json
backend/tasks.json
```

Advantages:

* Easy to implement
* No database setup required
* Good for small learning projects

Limitations:

* Not scalable
* Slower for large data
* No advanced querying

---

# Application Flow

```
User
 ↓
Login Page (index.html)
 ↓
POST /login
 ↓
Session Created
 ↓
Dashboard (dashboard.html)
 ↓
Task CRUD Operations
 ↓
Stored in tasks.json
```

---

# System Design Diagram

```
Frontend (HTML/CSS/JS)
        │
        ▼
Login Page → Dashboard
        │
        ▼
Backend API (Express)
  ├── POST /signup
  ├── POST /login
  ├── POST /logout
  └── CRUD /tasks
        │
        ▼
JSON Storage
  ├── users.json
  └── tasks.json
```

---

# 🚀 Future Improvements

Possible upgrades:

* Password hashing using **bcrypt**
* Use **MongoDB database**
* Add **task editing UI**
* Implement **task categories**
* Add **deployment (Render/Railway)**

---

# 👨‍💻 Author

Developed as a **Full Stack Learning Project**.

**Eneanya ferdinand**