# SkillSwap Application

This repository contains the full-stack implementation of the SkillSwap application, a platform where users can connect to exchange skills and knowledge.

## Project Structure

-   `/backend`: A Node.js and Express.js REST API that handles all server-side logic, including user authentication, profile management, and skill swap requests.
-   `/frontend`: A Next.js and React application that provides the client-side user interface.

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:
-   [Node.js](https://nodejs.org/) (v16 or later is recommended)
-   [npm](https://www.npmjs.com/) (which comes bundled with Node.js)
-   [MongoDB](https://www.mongodb.com/try/download/community) (Make sure you have a MongoDB server running, either locally or through a cloud service like MongoDB Atlas)

## Getting Started

Follow these instructions to get the application up and running on your local machine.

---

### 1. Backend Setup

First, let's get the backend server running.

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    Run the following command to install all the necessary packages for the backend.
    ```bash
    npm install
    ```

3.  **Create an Environment File:**
    Create a new file named `.env` in the `backend` directory. This file will store your environment variables securely. Copy the following content into it:
    ```
    MONGO_URI=mongodb://localhost:27017/skillswap
    JWT_SECRET=your_super_secret_jwt_token
    ```
    -   **`MONGO_URI`**: Replace the placeholder with your actual MongoDB connection string. The default value connects to a local MongoDB instance and a database named `skillswap`.
    -   **`JWT_SECRET`**: Replace this with a long, random, and secret string. This is used to sign the authentication tokens.

4.  **Start the Backend Server:**
    ```bash
    npm start
    ```
    The backend API should now be running and listening on `http://localhost:5000`.

---

### 2. Frontend Setup

Now, let's get the frontend application running in a separate terminal.

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    Run the following command to install all the necessary packages for the frontend.
    ```bash
    npm install
    ```

3.  **Start the Frontend Development Server:**
    ```bash
    npm run dev
    ```
    The frontend application should now be running. You can access it by opening your web browser and navigating to `http://localhost:3000`.

---

### 3. How to Use the Application

1.  **Register a New User:** Since this is a fresh setup, you'll need to create a new user account. Navigate to the registration page and create a new account.
2.  **Log In:** Use your newly created credentials to log in.
3.  **Create Your Profile:** After logging in, you'll be prompted to create your profile. Add your personal information and the skills you want to offer and learn.
4.  **Explore:** Navigate to the "Find Your Skill Swap" page to browse other users.
5.  **Request a Swap:** Find a user you're interested in and send them a skill swap request.
6.  **Manage Swaps:** Check the "My Skill Swaps" page to view and manage your incoming and outgoing requests.

Enjoy using SkillSwap!