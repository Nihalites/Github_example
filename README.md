# 🎓 Edova Co Teacher Demo

A **full-stack demo project** built to practice **CI/CD** and **GitHub Actions** workflows.

The app features JWT-based authentication with a React frontend and an Express backend.
All code quality is enforced automatically via a GitHub Actions pipeline on every pull request.

---

## 📁 Project Structure

```
project-root/
├── .github/
│   └── workflows/
│       └── ci.yml          ← GitHub Actions CI pipeline
├── backend/
│   ├── src/
│   │   ├── app.js          ← Express app setup
│   │   ├── server.js       ← Entry point
│   │   ├── middleware/
│   │   │   └── auth.js     ← JWT verification middleware
│   │   ├── models/
│   │   │   └── user.js     ← In-memory user store
│   │   └── routes/
│   │       ├── auth.js     ← /auth/register, /auth/login, /auth/me
│   │       └── protected.js← /protected (JWT required)
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          ← Top navigation bar
│   │   │   └── ProtectedRoute.jsx  ← Auth guard for routes
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── ProtectedData.jsx
│   │   ├── services/
│   │   │   └── api.js      ← All API fetch calls
│   │   ├── utils/
│   │   │   └── auth.js     ← Token management helpers
│   │   ├── App.jsx         ← Router configuration
│   │   ├── main.jsx        ← React entry point
│   │   └── index.css       ← Global design system
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 18+** installed
- **npm** (comes with Node.js)

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

---

### 2. Set Up and Run the Backend

```bash
# Navigate into the backend folder
cd backend

# Install dependencies
npm install

# Copy the example env file and edit if needed
cp .env.example .env

# Start the backend in development mode (with auto-restart)
npm run dev
```

The backend will run at: **http://localhost:5000**

To verify it's working, open: http://localhost:5000 — you should see a JSON welcome message.

---

### 3. Set Up and Run the Frontend

Open a **new terminal** (keep the backend running):

```bash
# Navigate into the frontend folder
cd frontend

# Install dependencies
npm install

# Start the Vite dev server
npm run dev
```

The frontend will run at: **http://localhost:5173**

---

### 4. Run Linting (Code Quality Checks)

```bash
# Backend lint
cd backend && npm run lint

# Frontend lint
cd frontend && npm run lint
```

---

### 5. Build the Frontend for Production

```bash
cd frontend && npm run build
```

The optimized output will be in `frontend/dist/`.

---

## 🔐 How the Auth Flow Works

```
1. User visits /register
   → Fills in name, email, password
   → Frontend calls POST /auth/register
   → Backend hashes the password (bcrypt) and stores the user in memory
   → Frontend redirects to /login

2. User visits /login
   → Fills in email, password
   → Frontend calls POST /auth/login
   → Backend verifies password against the stored hash
   → Backend signs a JWT token (expires in 2 hours) and returns it
   → Frontend saves the token in localStorage
   → Frontend redirects to /dashboard

3. User visits /dashboard or /protected
   → React's ProtectedRoute checks localStorage for a token
   → If no token → redirected to /login
   → If token exists → the page loads and calls GET /protected
   → The request sends:  Authorization: Bearer <token>
   → Backend's verifyToken middleware validates the JWT
   → If valid → returns protected data
   → If invalid/expired → returns 401 Unauthorized

4. User clicks Logout
   → Token is removed from localStorage
   → User is redirected to /login
   → All protected pages become inaccessible again
```

---

## ⚙️ GitHub Actions Pipeline Explained

The workflow file is at: `.github/workflows/ci.yml`

**When does it run?**
- On every `push` to `main`
- On every `pull_request` targeting `main`

**What does it do?**

| Step | Description |
|------|-------------|
| 📥 Checkout | Clones the repository code |
| 🟢 Setup Node | Installs Node.js 20 |
| 📦 Install deps | Runs `npm ci` for both backend and frontend |
| 🔍 Lint backend | Runs `npm run lint` in `/backend` |
| 🔍 Lint frontend | Runs `npm run lint` in `/frontend` |
| 🏗️ Build frontend | Runs `npm run build` in `/frontend` |
| ✅ Upload artifact | Saves the `dist/` folder as a downloadable artifact |

**If any step fails → the entire workflow fails → merge is blocked.**

---

## 🌿 Branching and Pull Request Workflow

### Initial Setup (First Push)

```bash
# On your laptop — push the base project to GitHub main
git init
git add .
git commit -m "initial commit: base project setup"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Feature Development (CI/CD Flow)

```bash
# 1. Create a feature branch from main
git checkout -b feature/my-new-feature

# 2. Make your changes, then stage and commit
git add .
git commit -m "feat: describe what you changed"

# 3. Push the feature branch to GitHub
git push origin feature/my-new-feature

# 4. Open a Pull Request on GitHub
#    → Go to your repo on GitHub
#    → Click "Compare & pull request"
#    → Set base: main, compare: feature/my-new-feature
#    → Add a description and create the PR

# 5. GitHub Actions will automatically run the CI checks
#    → You will see the checks in the PR "Checks" tab

# 6. If all checks pass → merge the PR into main
# 7. If any check fails → fix the code and push again
```

### Branch Protection (Recommended Setup)

To enforce that PRs must pass CI before merging:

1. Go to your GitHub repo → **Settings** → **Branches**
2. Click **Add branch protection rule**
3. Set **Branch name pattern**: `main`
4. Check: ✅ **Require status checks to pass before merging**
5. Search for and add: `Backend — Install & Lint` and `Frontend — Install, Lint & Build`
6. Check: ✅ **Require branches to be up to date before merging**
7. Click **Save changes**

Now no one can merge into `main` without passing CI. ✅

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Auth Required | Description |
|--------|----------|:---:|-------------|
| `GET` | `/` | No | Health check |
| `POST` | `/auth/register` | No | Register a new user |
| `POST` | `/auth/login` | No | Login and receive a JWT |
| `GET` | `/auth/me` | ✅ Yes | Get current user profile |
| `GET` | `/protected` | ✅ Yes | Get protected dashboard data |

**Protected routes** require the header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router 6, Vite |
| Backend | Node.js, Express 4 |
| Auth | JSON Web Tokens (jsonwebtoken), bcryptjs |
| Storage | In-memory (demo) — no database needed |
| CI/CD | GitHub Actions |
| Code Quality | ESLint |

---

## 📝 License

MIT — free to use for learning and demos.
