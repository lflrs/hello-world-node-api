# Hello World Node API + React UI

This project contains two parts:
- **Backend (Node/Express)**: Provides a simple API.
- **Frontend (React)**: A user interface that consumes the API.

---

## 🚀 Installation and Setup

### 1. Clone the repository
git clone https://github.com/<your-username>/hello-world-node-api.git
cd hello-world-node-api

### 2. Install backend dependencies
npm install

### 3. Run the backend server
node src/server.js
The backend will be available at: http://localhost:3000

### 4. Create and set up the frontend
Navigate to your project folder and create the React app (if not already created):
npx create-react-app hello-world-ui
cd hello-world-ui

### 5. Install frontend dependencies
npm install

### 6. Run the frontend server
npm start
The frontend will run at: http://localhost:3001

---

## 🔗 Communication
- Backend: http://localhost:3000
- Frontend: http://localhost:3001 (fetches data from the backend)

---

## 🛠️ Git Workflow

Initialize the repository (if not already):
git init

Stage all files:
git add .

Commit changes:
git commit -m "Initial commit: backend + frontend"

Add remote (GitHub):
git remote add origin https://github.com/<your-username>/<repo-name>.git

Push to GitHub:
git push -u origin main

Update later changes:
git add .
git commit -m "Update frontend and backend"
git push

---

## 📦 Dependencies
- **Backend**: express, cors
- **Frontend**: react, react-dom

---

## 🧑‍💻 Author
Created by Luciano Luconi.