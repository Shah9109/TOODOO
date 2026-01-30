# MERN Stack Todo Application

A complete, production-ready MERN stack To-Do application built for learning purposes. This project demonstrates authentication, CRUD operations, state management, and deployment.

## Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS
- Context API (State Management)
- Axios (API Requests)
- Chart.js (Dashboard Visualization)

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication (HttpOnly Cookies)
- Bcrypt (Password Hashing)

## Features

- **User Authentication**: Register, Login, Logout (JWT based).
- **Todo Management**: Create, Read (Pagination + Search), Update, Delete.
- **Dashboard**: Visual statistics of todos (Completed vs Pending).
- **Profile**: Update user details.
- **Security**: Protected routes, secure cookies, helmet, CORS.

## Folder Structure

```
TOODOO/
├── client/                 # Frontend React App
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React Context (Auth, Todo)
│   │   ├── pages/          # Application Pages
│   │   ├── utils/          # Utilities (Axios setup)
│   │   ├── App.jsx         # Main App Component
│   │   └── main.jsx        # Entry Point
│   └── ...
├── server/                 # Backend Node/Express App
│   ├── src/
│   │   ├── config/         # Database config
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Auth & Error middleware
│   │   ├── models/         # Mongoose Models
│   │   ├── routes/         # API Routes
│   │   └── utils/          # Helper functions
│   ├── seeder.js           # Dummy data seeder
│   ├── server.js           # Entry Point
│   └── ...
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local or Atlas Connection String)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd TOODOO
    ```

2.  **Setup Backend**
    ```bash
    cd server
    npm install
    ```
    Create a `.env` file in `server/` root:
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/mern-todo-dummy # Or your Atlas URI
    JWT_SECRET=your_super_secret_key
    JWT_EXPIRE=30d
    CLIENT_URL=http://localhost:5173
    NODE_ENV=development
    ```

3.  **Setup Frontend**
    ```bash
    cd ../client
    npm install
    ```

### Running Locally

1.  **Start Backend**
    ```bash
    cd server
    npm run dev
    ```
    Server runs on `http://localhost:5000`.

2.  **Start Frontend**
    ```bash
    cd client
    npm run dev
    ```
    Client runs on `http://localhost:5173`.

### Seeding Dummy Data

To populate the database with dummy users and todos:
```bash
cd server
npm run data:import
```
To destroy data:
```bash
npm run data:destroy
```

## API Documentation

### Auth Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user & get token
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Todo Endpoints
- `GET /api/todos` - Get all todos (supports `?pageNumber=1&keyword=search`)
- `POST /api/todos` - Create a new todo
- `GET /api/todos/stats` - Get todo statistics
- `GET /api/todos/:id` - Get single todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

## Deployment Guide

### Backend (Render)
1.  Push code to GitHub.
2.  Create a new **Web Service** on Render.
3.  Connect your repository.
4.  Root Directory: `server`
5.  Build Command: `npm install`
6.  Start Command: `node server.js`
7.  Add Environment Variables from `.env` (Use your MongoDB Atlas URI).

### Frontend (Vercel)
1.  Import project to Vercel.
2.  Root Directory: `client`
3.  Build Command: `vite build` (or `npm run build`)
4.  Output Directory: `dist`
5.  Add Environment Variable (if needed, though Vite uses `import.meta.env`):
    - Update `client/src/utils/api.js` to point to your Render Backend URL in production.
    - Example: `const baseURL = import.meta.env.PROD ? 'https://your-backend.onrender.com/api' : 'http://localhost:5000/api';`

### MongoDB Atlas
1.  Create a cluster.
2.  Allow access from anywhere (`0.0.0.0/0`) or specific IPs.
3.  Get the connection string and use it as `MONGO_URI`.

---

Built with ❤️ for learning MERN Stack.
