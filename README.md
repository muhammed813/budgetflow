# BudgetFlow — Personal Budget & Expense Tracker

BudgetFlow is a full-stack personal finance web application that allows users to securely register, manage their income and expenses, track real-time balance summaries, and filter transactions by category and month.

## Features

- **User Authentication:** Secure registration and login with password hashing (`bcryptjs`) and JSON Web Tokens (`JWT`).
- **Protected Routes:** Frontend route protection ensuring only authenticated users can access the dashboard.
- **Transaction Management (CRUD):** Create, view, edit, and delete income and expense records.
- **Real-Time Financial Summary:** Automatic calculation of Net Balance, Total Income, and Total Expense.
- **Dynamic Filtering:** Instant filtering by category (`Food`, `Transportation`, `Education`, `Entertainment`, `Bills`, `Other`) and by month/year.

## Tech Stack

- **Frontend:** React (Vite), React Router DOM, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Security:** JWT, bcryptjs, dotenv, CORS

## Setup & Installation

### 1. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/` with the following variables:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```
Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## Repository

- GitHub: https://github.com/muhammed813/budgetflow