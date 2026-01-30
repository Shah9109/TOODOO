# 🚀 Step-by-Step Deployment & Usage Guide

This guide will walk you through testing the application, setting up a real database, and deploying it to the web.

---

## 1️⃣ Phase 1: Test Authentication Locally

Before deploying, let's verify the app is working on your machine.

1.  **Open the App**: Go to [http://localhost:5174](http://localhost:5174).
2.  **Register a User**:
    *   Click **Register** in the top right.
    *   Enter Name: `Test User`
    *   Enter Email: `user@test.com`
    *   Enter Password: `password123`
    *   Click **Register**.
3.  **Verify Login**:
    *   You should be redirected to the **Dashboard** automatically.
    *   If not, click **Login** and use the credentials above.
4.  **Check Profile**:
    *   Click **Profile** in the navbar to see your details.
5.  **Logout**:
    *   Click **Logout** to test the logout functionality.

---

## 2️⃣ Phase 2: Setup MongoDB Atlas (Real Database)

Currently, the app uses an "in-memory" database, which loses data when the server stops. Let's get a real cloud database.

1.  **Create Account**: Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and sign up (it's free).
2.  **Create a Cluster**:
    *   Choose **M0 Sandbox** (Free Tier).
    *   Select a provider (AWS) and region close to you.
    *   Click **Create**.
3.  **Setup Security**:
    *   **Database Access**: Create a database user (e.g., username: `admin`, password: `your_password`). **Remember this password!**
    *   **Network Access**: Click "Add IP Address" -> Select **"Allow Access from Anywhere"** (`0.0.0.0/0`). This is required for Render deployment.
4.  **Get Connection String**:
    *   Click **Connect** on your cluster.
    *   Select **Drivers** (Node.js).
    *   Copy the connection string. It looks like:
        `mongodb+srv://admin:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority`
    *   Replace `<password>` with your actual password.

---

## 3️⃣ Phase 3: Deploy Backend to Render

We will deploy the Node.js server first.

1.  **Push Code to GitHub**:
    *   Create a new repository on GitHub.
    *   Push this entire `TOODOO` folder to it.
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin <your-repo-url>
    git push -u origin main
    ```

2.  **Create Service on Render**:
    *   Sign up at [Render.com](https://render.com/).
    *   Click **New +** -> **Web Service**.
    *   Connect your GitHub repository.

3.  **Configure Service**:
    *   **Name**: `toodoo-api` (or similar)
    *   **Root Directory**: `server` (Important!)
    *   **Environment**: Node
    *   **Build Command**: `npm install`
    *   **Start Command**: `node server.js`

4.  **Environment Variables (Env Vars)**:
    *   Scroll down to "Environment Variables".
    *   Add the following keys and values:
        *   `MONGO_URI`: (Paste your MongoDB connection string from Phase 2)
        *   `JWT_SECRET`: `supersecretkey123` (or a more complex secret)
        *   `NODE_ENV`: `production`
        *   `CLIENT_URL`: `https://your-frontend-app.vercel.app` (You will update this after Phase 4)

5.  **Deploy**: Click **Create Web Service**. Wait for it to show "Live". Copy the **Backend URL** (e.g., `https://toodoo-api.onrender.com`).

---

## 4️⃣ Phase 4: Deploy Frontend to Vercel

Now let's deploy the React frontend.

1.  **Go to Vercel**: Sign up at [Vercel.com](https://vercel.com/).
2.  **Add New Project**:
    *   Click **Add New...** -> **Project**.
    *   Import the same GitHub repository.
3.  **Configure Project**:
    *   **Framework Preset**: Vite
    *   **Root Directory**: Click "Edit" and select `client`.
4.  **Environment Variables**:
    *   Click "Environment Variables".
    *   Add Key: `VITE_API_URL`
    *   Add Value: Your **Render Backend URL** from Phase 3 (e.g., `https://toodoo-api.onrender.com/api`).
    *   *Note: Ensure you add `/api` at the end if your backend expects it, but usually the base URL is enough depending on your axios setup. In this app, our `api.js` expects the base URL to include `/api` if you want, or just the host.
    *   **Correction**: Our `client/src/utils/api.js` code is:
        ```javascript
        baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
        ```
        So set `VITE_API_URL` to `https://toodoo-api.onrender.com/api`.

5.  **Deploy**: Click **Deploy**.

---

## 5️⃣ Phase 5: Final Connection

1.  Once Vercel finishes, you will get a **Frontend URL** (e.g., `https://toodoo-frontend.vercel.app`).
2.  Go back to **Render Dashboard** -> Your Backend Service -> **Environment**.
3.  Update `CLIENT_URL` to match your new **Frontend URL**.
4.  **Redeploy** the backend (Manual Deploy -> Deploy latest commit) so it allows CORS from your new frontend.

🎉 **Done! Your MERN Stack App is live!**
