# 💰 Expense Tracker

A full-stack, responsive expense tracking web application featuring a soft pastel glassmorphism UI, JWT authentication, visual interactive charts, and pre-seeded demo data and files.

The project is split into a **React (Vite)** frontend SPA and a **Java Spring Boot** backend REST API.

---

## 🌐 Live Deployments

| Component | Platform | URL |
| :--- | :--- | :--- |
| **💻 Frontend** | Vercel | [https://expense-tracker-frontend-jade-tau.vercel.app](https://expense-tracker-frontend-jade-tau.vercel.app) |
| **⚙️ Backend** | Render (via Docker) | [https://expense-tracker-5v67.onrender.com](https://expense-tracker-5v67.onrender.com) |

---

## ⚙️ Technology & Language Stack

| Layer | Language / Technology | Specification | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend Core** | JavaScript | ES6+ | SPA client-side logic |
| **Frontend UI Framework** | React | React 19 | Component-based interface rendering |
| **Frontend Bundler** | Vite | Vite 6 | Development server & production bundler |
| **Frontend Routing** | React Router | React Router Dom 7 | Page routing & auth guards |
| **Frontend Styling** | CSS | Vanilla CSS | Custom pastel-themed styling and layout |
| **Backend Core** | Java | Java 17 | Core backend programming language |
| **Backend Framework** | Spring Boot | Spring Boot 3.3.4 | REST API, IOC container, and Web server |
| **Backend Security** | Spring Security | Spring Security 6 | JWT authentication filter & endpoint protection |
| **Database** | H2 Database | H2 (File-based) | Relational database (persisted to `./data/`) |
| **OR Mapper** | Hibernate (JPA) | Spring Data JPA | Entity mapping and database access queries |
| **Containerization** | Docker | Dockerfile | Packaging backend environment for Render |

---

## 🏗️ Architecture & Communication Flow

Below is the interaction workflow between the client, backend API server, and database:

```mermaid
sequenceDiagram
    participant User as User Browser
    participant FE as React Frontend (Vercel)
    participant BE as Spring Boot REST API (Render)
    participant DB as H2 Database (File)

    User->>FE: Open URL / Login
    FE->>BE: POST /api/auth/login (Credentials)
    BE->>DB: Query User & verify hashed password
    DB-->>BE: User Record
    BE-->>FE: Return JWT Token
    Note over FE: Store JWT in localStorage

    User->>FE: View Reports / Add Expense
    FE->>BE: GET /api/transactions (Header: Bearer <JWT>)
    Note over BE: JwtFilter validates token signature
    BE->>DB: Select * from Transactions where user_id = ?
    DB-->>BE: Transaction List
    BE-->>FE: Return JSON Response
    FE->>User: Render Pastel Charts (Chart.js)
```

### End-to-End Execution Flow (Frontend → Backend → Database)

1. **Frontend Boot (`frontend/`)**:
   - `frontend/index.html` loads `src/main.jsx`, which mounts `src/App.jsx` and `src/styles/theme.css`.
   - `App.jsx` checks `localStorage` for `token` and `user`. If missing, it routes to `pages/Login.jsx` or `pages/Register.jsx`; if present, it renders `components/Navbar.jsx` and `pages/Home.jsx` (or `pages/Reports.jsx`).
2. **API Request & Dev Proxy (`frontend/src/services/api.js` → `frontend/vite.config.js`)**:
   - Pages/components call `authAPI`, `transactionAPI`, or `reportAPI` in `src/services/api.js`.
   - The Axios request interceptor attaches `Authorization: Bearer <token>` from `localStorage`.
   - Vite's dev server (`localhost:5173`) proxies `/api/*` requests to the Spring Boot server at `http://localhost:8082`.
3. **Backend Security & Routing (`backend/src/main/java/com/expensetracker/`)**:
   - `ExpenseTrackerApplication.java` boots Spring Boot on port `8082` (`src/main/resources/application.properties`).
   - `security/SecurityConfig.java` allows `/api/auth/**` and `/h2-console/**`, and routes all other requests through `security/JwtFilter.java`.
   - `JwtFilter` validates the JWT with `security/JwtUtil.java`, loads the `User` via `repository/UserRepository.java`, and sets Spring's `SecurityContext`.
4. **Controller → Service → Repository → H2 Database**:
   - `controller/AuthController.java`, `TransactionController.java`, or `ReportController.java` validates the DTO (`dto/*`) and delegates to `service/AuthService.java`, `TransactionService.java`, or `ReportService.java`.
   - Services run business logic and call `repository/UserRepository.java` or `repository/TransactionRepository.java` (Spring Data JPA).
   - JPA reads/writes the H2 file database at `backend/data/expense_tracker_db` and returns JSON DTOs back to the React components.

---

## 🔐 Detailed Authentication Flow

The application implements a secure, stateless session architecture using JSON Web Tokens (JWT):

1. **Password Protection**: Users' passwords are encrypted before database insertion using the **BCrypt** hashing algorithm (strength factor 10). Plaint text passwords are never stored or logged.
2. **Session Token Generation**: Upon successful login, the server builds a JWT signed with a secure cryptographic key using the **HS256** signature algorithm. The token contains the user's ID, email, name, and an expiration timestamp (configured for 24 hours).
3. **Client-Side Authorization**: The frontend saves the token in `localStorage`. 
4. **Axios Interceptor**: An Axios request interceptor intercepts all HTTP requests sent by the client. If a token is found in storage, it automatically formats and appends the `Authorization: Bearer <token>` header.
5. **Spring Security Filter Chain**: A custom `JwtFilter` intercepts requests on the backend, extracts the header, parses the JWT signature, loads user details into Spring's `SecurityContext`, and permits or blocks the request accordingly.

---

## 📋 Environment Configuration Reference

You can configure both the frontend and backend using environment variables. Below is the full reference:

### Frontend Environment Variables (`frontend/`)

| Variable Name | Required | Default Value | Description |
| :--- | :--- | :--- | :--- |
| `VITE_API_URL` | No | `/api` | The base URL of the backend REST API. In development, it defaults to `/api` which is proxied to `localhost:8082`. In production, set it to the backend domain (e.g., `https://api.domain.com`). |

### Backend Environment Variables (`backend/`)

| Variable Name | Required | Default Value | Description |
| :--- | :--- | :--- | :--- |
| `SERVER_PORT` | No | `8082` | Port on which the Spring Boot web server runs. |
| `ALLOWED_ORIGINS` | No | `http://localhost:5173,http://localhost:3000` | Comma-separated list of allowed frontend domains for CORS policy. |
| `SPRING_DATASOURCE_URL` | No | `jdbc:h2:file:./data/expense_tracker_db` | Connection string for the H2 database file. |
| `APP_JWT_SECRET` | No | `ExpenseTrackerSuperSecretKey...` | Cryptographic secret used to sign and verify JWT authorization tokens. |
| `APP_JWT_EXPIRATION_MS` | No | `86400000` | Duration (in milliseconds) before a JWT token expires (default is 24 hours). |

---

## ✨ Features Detail

- **JWT-Based Authentication** — Secure registration, login, and token validation (BCrypt password hashing).
- **One-Click Guest Mode** — Try the app instantly with pre-seeded demo transactions (₹40,000 income, with pre-loaded food, travel, and shopping expenses).
- **Complete CRUD Operations** — Add, edit, or delete transactions (income or expenses).
- **Flexible Categories** — 7 built-in categories: Food 🍔, Travel ✈️, Shopping 🛍️, Bills 📄, Health 💊, Entertainment 🎬, Other 📌.
- **Beautiful Wallet Card** — Real-time display of total balance, total income, and total expenses.
- **Dynamic Charting** — Interactive pie charts (category breakdown) and bar charts (monthly trends) powered by Chart.js.
- **Pastel Glassmorphic Design** — Stunning modern interface optimized for mobile and desktop screens.

---

## 🗄️ Database Inspection Guide (H2 Console)

You can inspect the relational tables and run queries against the local database while the backend is running.

1. Start the Spring Boot backend server (`mvn spring-boot:run`).
2. Open your web browser and navigate to `http://localhost:8082/h2-console`.
3. Fill in the connection settings exactly as follows:
   - **Driver Class**: `org.h2.Driver`
   - **JDBC URL**: `jdbc:h2:file:./data/expense_tracker_db`
   - **User Name**: `sa`
   - **Password**: *(Leave empty)*
4. Click **Test Connection** to verify, then click **Connect**.
5. You can now view database schemas and run SQL queries like:
   ```sql
   SELECT * FROM TRANSACTIONS;
   SELECT * FROM USERS;
   ```

---

## 💻 Key Execution Commands

### Manual Execution in VS Code (Step-by-Step)

**Prerequisites:** Java 17+, Node.js 18+, and VS Code.

1. **Open the workspace in VS Code**:
   - Open `expense-tracker/` in VS Code (`File` → `Open Folder...`).
2. **Terminal 1 — Start the Backend (Spring Boot on port `8082`)**:
   - Open an integrated terminal (`Ctrl + \``) and run:
     ```powershell
     cd backend
     .\mvnw.cmd spring-boot:run
     ```
     *(On macOS/Linux: `./mvnw spring-boot:run`. If Maven is installed globally, `mvn spring-boot:run` also works.)*
   - Wait until you see `Started ExpenseTrackerApplication` in the terminal.
3. **Terminal 2 — Start the Frontend (Vite + React on port `5173`)**:
   - Click the **`+`** icon in the VS Code terminal panel to open a second terminal, then run:
     ```powershell
     cd frontend
     npm install
     npm run dev
     ```
     *(Windows PowerShell note: if `npm` is blocked by execution policy, run `npm.cmd install` and `npm.cmd run dev`.)*
4. **Open the App**:
   - Visit `http://localhost:5173` in your browser.
   - Click **Try as Guest (with sample data)** or **Sign up here** to create an account.

### Local Development

| Action | Path | Command |
| :--- | :--- | :--- |
| **Start Backend API** | `backend/` | `mvn spring-boot:run` (or `./mvnw spring-boot:run`) |
| **Start Frontend App** | `frontend/` | `npm run dev` (Runs on port `5173`) |
| **Install Frontend Packages** | `frontend/` | `npm install` |

### Production Builds & Bundling

| Action | Path | Command |
| :--- | :--- | :--- |
| **Build Backend JAR** | `backend/` | `mvn clean package -DskipTests` |
| **Build Frontend Static Assets** | `frontend/` | `npm run build` (Outputs to `dist/`) |
| **Build Docker Container** | `backend/` | `docker build -t expense-tracker-backend .` |
| **Run Docker Container** | `backend/` | `docker run -e SERVER_PORT=8080 -p 8080:8080 expense-tracker-backend` |

### Deployment & Git Commands

| Action | Path | Command |
| :--- | :--- | :--- |
| **Make wrapper executable (Linux)** | Root | `git update-index --chmod=+x backend/mvnw` |
| **Login to Vercel CLI** | `frontend/` | `vercel login` |
| **Add Vercel Env Variable** | `frontend/` | `vercel env add VITE_API_URL production --value <backend-api-url> --yes` |
| **Deploy Frontend to Vercel** | `frontend/` | `vercel --prod --yes` |

---

## 📁 Project Structure

```
expense-tracker/
├── backend/                          # Java Spring Boot REST API
│   ├── src/main/java/com/expensetracker/
│   │   ├── model/                    # JPA Entities (User, Transaction)
│   │   ├── repository/               # Database Query interfaces
│   │   ├── dto/                      # REST Request/Response structures
│   │   ├── service/                  # Business logic classes
│   │   ├── controller/               # REST Endpoints
│   │   ├── security/                 # JWT Filtering & Config
│   │   └── ExpenseTrackerApplication.java
│   ├── src/main/resources/
│   │   └── application.properties    # App configs (CORS, H2, JWT keys)
│   ├── Dockerfile                    # Containerization config for Render
│   └── pom.xml                       # Maven dependency tree
├── frontend/                         # React + Vite SPA
│   ├── src/
│   │   ├── components/               # Navbar, Wallet Dashboard, Transaction Forms
│   │   ├── pages/                    # Home page, Auth pages, Reports page
│   │   ├── services/                 # Axios API HTTP client
│   │   ├── styles/                   # Global CSS & theme colors
│   │   └── App.jsx
│   ├── vercel.json                   # Vercel SPA client rewrite settings
│   ├── vite.config.js                # Vite build and dev server proxy settings
│   └── package.json                  # Frontend packages
└── README.md
```

---

## 📡 API Endpoints Reference

All secure endpoints require a valid JWT token passed in the `Authorization` header as `Bearer <token>`.

| Method | Endpoint | Auth Required | Description | Request Body Example / Response |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | No | Creates a new user profile | `{ "name": "...", "email": "...", "password": "..." }` |
| **POST** | `/api/auth/login` | No | Authenticates credentials and returns a JWT | `{ "email": "...", "password": "..." }` |
| **POST** | `/api/auth/guest` | No | Registers/Logs in a temporary profile with dummy transaction data | Returns login response with JWT |
| **GET** | `/api/transactions` | **Yes** | Returns user transactions (supports filter by category/date) | Query Params: `category`, `startDate`, `endDate` |
| **POST** | `/api/transactions` | **Yes** | Records a new income or expense transaction | `{ "description": "🍔 Lunch", "amount": 250, "type": "Expense", "category": "Food", "date": "2026-08-02" }` |
| **PUT** | `/api/transactions/:id` | **Yes** | Modifies an existing transaction record | `{ "description": "🍔 Lunch Updated", "amount": 300, ... }` |
| **DELETE**| `/api/transactions/:id` | **Yes** | Permanently deletes a transaction record | Status `200 OK` |
| **GET** | `/api/transactions/summary`| **Yes** | Aggregates total balance, income, and expense | `{ "balance": 35000, "totalIncome": 40000, "totalExpense": 5000 }` |
| **GET** | `/api/reports/category` | **Yes** | Aggregates total amount spent per category (Pie Chart data) | List of `{ "category": "Food", "amount": 5000 }` |
| **GET** | `/api/reports/monthly` | **Yes** | Aggregates income/expense history by month (Bar Chart data) | List of `{ "month": "August", "income": 40000, "expense": 5000 }` |

---

## 💬 Troubleshooting & FAQ

#### Q1: Why do I get a 404 error when refreshing the browser on Vercel?
**A**: This occurs because React is a Single Page Application (SPA). If you refresh on `/reports`, the browser requests `/reports` directly from Vercel's server, which doesn't exist as a static file. We resolved this by adding the `vercel.json` file, which rewrites all route requests back to `/index.html` and lets React Router handle the path client-side.

#### Q2: What is the CORS error and how does `ALLOWED_ORIGINS` fix it?
**A**: Cross-Origin Resource Sharing (CORS) is a security mechanism built into browsers to prevent scripts on one site (Vercel) from reading data from another (Render). The backend must explicitly whitelist the Vercel site's domain. Setting the `ALLOWED_ORIGINS` environment variable on Render updates this whitelist dynamically.

#### Q3: Does the H2 database reset every time Render spins down?
**A**: Yes. Since Render's free tier spins down on inactivity and uses ephemeral storage for Docker containers, the file-based database resets on restart. To achieve persistent database storage in production, you can replace H2 in `application.properties` with a PostgreSQL database URL (e.g. Render PostgreSQL or Supabase) which can be done by overriding `spring.datasource.url` environment variables.
