# 💰 Expense Tracker

A full-stack expense tracking web application with a **Java Spring Boot** backend and **React (Vite)** frontend. Features a soft pastel UI, JWT authentication, visual charts, and pre-seeded demo data.

![Tech Stack](https://img.shields.io/badge/Backend-Spring_Boot_3.3-6DB33F?style=flat-square&logo=springboot)
![Tech Stack](https://img.shields.io/badge/Frontend-React_+_Vite-61DAFB?style=flat-square&logo=react)
![Tech Stack](https://img.shields.io/badge/Database-H2_(file_based)-003B6F?style=flat-square)
![Tech Stack](https://img.shields.io/badge/Auth-JWT-000000?style=flat-square&logo=jsonwebtokens)

---

## ✨ Features

- **User Registration & Login** — JWT-based authentication with password hashing (BCrypt)
- **Guest Mode** — One-click demo with pre-seeded data (₹40,000 salary, ₹5,000 food, ₹2,000 travel, ₹3,000 shopping)
- **Add / Edit / Delete** income & expense transactions
- **7 Categories** — Food 🍔, Travel ✈️, Shopping 🛍️, Bills 📄, Health 💊, Entertainment 🎬, Other 📌
- **Dashboard** — Beautiful wallet card showing balance, total income, and total expenses
- **Filters** — Search transactions by category and date range
- **Visual Reports** — Pie chart (category breakdown) and bar chart (monthly trends) via Chart.js
- **Responsive** — Works great on desktop and mobile
- **Encouraging Microcopy** — Friendly messages like "You saved ₹30,000 this month 🎉"

---

## 📁 Project Structure

```
expense-tracker/
├── backend/                          # Java Spring Boot API
│   ├── src/main/java/com/expensetracker/
│   │   ├── model/                    # JPA Entities (User, Transaction)
│   │   ├── repository/               # Spring Data JPA Repositories
│   │   ├── dto/                      # Request/Response DTOs
│   │   ├── service/                  # Business Logic
│   │   ├── controller/               # REST Controllers
│   │   ├── security/                 # JWT Filter, Config, Util
│   │   ├── exception/                # Global Error Handler
│   │   └── ExpenseTrackerApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/                         # React + Vite SPA
│   ├── src/
│   │   ├── components/               # Navbar, Dashboard, TransactionForm, etc.
│   │   ├── pages/                    # Login, Register, Home, Reports
│   │   ├── services/                 # Axios API client
│   │   ├── styles/                   # Pastel theme CSS
│   │   └── App.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 🚀 Prerequisites

| Tool   | Version |
|--------|---------|
| Java   | 17+     |
| Maven  | 3.8+    |
| Node.js| 18+     |
| npm    | 9+      |

---

## ⚙️ Setup & Run

### 1. Backend (Spring Boot)

```bash
cd backend

# Build and run
mvn spring-boot:run
```

The API will start on **http://localhost:8080**

> H2 Console available at http://localhost:8080/h2-console (JDBC URL: `jdbc:h2:file:./data/expense_tracker_db`)

### 2. Frontend (React + Vite)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at **http://localhost:5173**

> The Vite dev server proxies `/api/*` requests to the Spring Boot backend on port 8080.

---

## 🎯 Quick Start (Guest Mode)

1. Start both backend and frontend
2. Open http://localhost:5173
3. Click **"Try as Guest"** on the login page
4. Explore the app with pre-loaded seed data:
   - **Income**: Salary ₹40,000
   - **Expenses**: Food ₹5,000, Travel ₹2,000, Shopping ₹3,000
   - **Balance**: ₹30,000

---

## 📡 API Endpoints

| Method | Endpoint                | Auth | Description                    |
|--------|-------------------------|------|--------------------------------|
| POST   | `/api/auth/register`    | No   | Register a new user            |
| POST   | `/api/auth/login`       | No   | Login with email/password      |
| POST   | `/api/auth/guest`       | No   | Login as guest with seed data  |
| GET    | `/api/transactions`     | Yes  | List transactions (filterable) |
| POST   | `/api/transactions`     | Yes  | Create a transaction           |
| PUT    | `/api/transactions/:id` | Yes  | Update a transaction           |
| DELETE | `/api/transactions/:id` | Yes  | Delete a transaction           |
| GET    | `/api/transactions/summary` | Yes | Dashboard totals           |
| GET    | `/api/reports/category` | Yes  | Category breakdown             |
| GET    | `/api/reports/monthly`  | Yes  | Monthly income/expense trends  |

---

## 🎨 Design

- **Palette**: Soft pastels — mint green, lavender, baby blue, soft yellow
- **Typography**: Quicksand (headings) + Poppins (body)
- **Corners**: 16–24px rounded on all cards, buttons, inputs
- **Animations**: Smooth hover transitions and fade-in-up page loads
- **Icons**: Playful emoji icons per category

---

## 🛠 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Backend   | Java 17, Spring Boot 3.3, Spring Security, Spring Data JPA |
| Database  | H2 (file-based, persists across restarts) |
| Auth      | JWT (JJWT 0.12)                   |
| Frontend  | React 19, Vite, React Router 7    |
| Charts    | Chart.js + react-chartjs-2        |
| HTTP      | Axios                             |
| Styling   | Vanilla CSS (custom pastel theme) |
