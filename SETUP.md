# Online Quiz Maker - Complete Setup Guide

## 📋 Table of Contents
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [Running the Application](#running-the-application)
- [Features Overview](#features-overview)
- [API Endpoints](#api-endpoints)
- [Troubleshooting](#troubleshooting)

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** (comes with Node.js)
- **MongoDB** (v4 or higher) - [Download](https://www.mongodb.com/try/download/community)

To verify installations:
```bash
node --version
npm --version
mongod --version
```

## 📁 Project Structure

```
Online-Quiz-Maker/
├── backend/                  # Express.js API server
│   ├── src/
│   │   ├── config/          # Database and configuration
│   │   ├── controllers/      # Business logic
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth and error handling
│   │   ├── types/           # TypeScript interfaces
│   │   └── server.ts        # Entry point
│   ├── .env                 # Environment variables
│   ├── package.json         # Dependencies
│   └── tsconfig.json        # TypeScript config
│
├── frontend/                # React TypeScript app
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Auth/        # Login, Register
│   │   │   ├── Quiz/        # Quiz creation, taking
│   │   │   ├── Results/     # Results display
│   │   │   └── Navigation/  # Navbar
│   │   ├── pages/           # Page components
│   │   ├── services/        # API calls
│   │   ├── context/         # Auth context
│   │   ├── types/           # TypeScript interfaces
│   │   ├── App.tsx          # Main app component
│   │   └── index.tsx        # Entry point
│   ├── .env                 # Environment variables
│   ├── package.json         # Dependencies
│   └── tsconfig.json        # TypeScript config
│
├── package.json             # Root package.json
├── README.md                # Project documentation
├── SETUP.md                 # This file
├── CONTRIBUTING.md          # Contribution guidelines
└── LICENSE                  # MIT License
```

## 🔧 Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
The `.env` file is already set up with default values. For production, update:
- `JWT_SECRET` - Change to a strong, random secret
- `MONGODB_URI` - Update if using MongoDB Atlas or different local port

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/quiz-maker
JWT_SECRET=your_strong_secret_key_here
NODE_ENV=development
```

### Step 4: Verify MongoDB Connection
Make sure MongoDB is running:
```bash
# On Windows (if installed as service, it should auto-start)
# Or manually run:
mongod

# On macOS with Homebrew:
brew services start mongodb-community

# On Linux:
sudo systemctl start mongod
```

Test the connection:
```bash
mongosh
# Should open MongoDB shell
```

### Step 5: Build and Test Backend
```bash
# Build TypeScript
npm run build

# Start development server (with auto-reload)
npm run dev

# You should see:
# Server is running on port 5000
# MongoDB connected successfully
# Health check: http://localhost:5000/api/health
```

### Step 6: Test API Health Check
Open browser or use curl:
```bash
# In another terminal:
curl http://localhost:5000/api/health
# Response: {"status":"OK","message":"Server is running"}
```

## 🎨 Frontend Setup

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
The `.env` file is already configured with:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

For production deployment, update this to your backend URL.

### Step 4: Start Development Server
```bash
npm start

# The app will open at: http://localhost:3000
# Auto-reloads on file changes
```

## ▶️ Running the Application

### Option 1: Run Both Servers in Separate Terminals

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server running on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# App running on http://localhost:3000
```

### Option 2: Run Simultaneously (from root directory)
```bash
# Install all dependencies
npm run install-all

# Run both servers (requires running in separate terminal tabs)
# Terminal 1:
npm run dev-backend

# Terminal 2:
npm run dev-frontend
```

## 🚀 Features Overview

### 1. **User Authentication**
- User registration with email validation
- Secure login with JWT tokens
- Password encryption with bcryptjs
- Session management

**Test Account:**
- Create your own account via registration page

### 2. **Quiz Creation**
- Create quizzes with multiple questions
- Add multiple-choice answers
- Mark correct answers
- Set difficulty level (Easy, Medium, Hard)
- Categorize quizzes

**To Create:**
1. Log in to your account
2. Click "Create Quiz" button
3. Fill in quiz details
4. Add questions with options
5. Mark correct answers
6. Submit to publish

### 3. **Quiz Taking**
- Browse available quizzes
- Filter by category and difficulty
- Take quizzes with one question per page
- Progress indicator
- Immediate feedback on answers

**To Take:**
1. Log in or stay anonymous
2. Browse or search quizzes on home page
3. Click "Take Quiz"
4. Answer all questions
5. Submit to see results

### 4. **Results & Scoring**
- Instant score calculation
- Percentage display
- Question review with correct answers
- Performance metrics
- Results history

**To View:**
1. Click "My Results" (logged in users)
2. View all completed quizzes
3. See scores and percentages
4. Option to retake quizzes

### 5. **Mobile Responsiveness**
- Fully responsive design
- Works on mobile, tablet, desktop
- Touch-friendly interfaces
- Optimized layouts

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (requires token)

### Quizzes
- `GET /api/quizzes` - Get all quizzes (with filters)
- `GET /api/quizzes/:id` - Get quiz details
- `POST /api/quizzes` - Create new quiz (requires auth)
- `PUT /api/quizzes/:id` - Update quiz (requires auth)
- `DELETE /api/quizzes/:id` - Delete quiz (requires auth)

### Results
- `POST /api/results/submit` - Submit quiz answers
- `GET /api/results` - Get user's results (requires auth)
- `GET /api/results/:id` - Get specific result
- `GET /api/results/quiz/:quizId/stats` - Get quiz statistics

## 🛠️ Troubleshooting

### MongoDB Connection Issues
**Problem:** "MongoDB connection error"
```bash
# Solution 1: Start MongoDB
mongod

# Solution 2: Check connection string in .env
# Default: mongodb://localhost:27017/quiz-maker

# Solution 3: Use MongoDB Atlas (cloud)
# Update MONGODB_URI to: mongodb+srv://username:password@cluster.mongodb.net/quiz-maker
```

### Port Already in Use
**Problem:** "Port 5000 is already in use"
```bash
# Solution 1: Kill process on port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:5000 | xargs kill -9

# Solution 2: Change PORT in backend/.env
PORT=5001
```

### CORS Errors
**Problem:** "CORS policy: No 'Access-Control-Allow-Origin' header"
```bash
# Solution: Ensure REACT_APP_API_URL in frontend/.env matches backend URL
# Check that both frontend and backend are running
# Verify backend is on port 5000 (or update frontend .env)
```

### npm Dependencies Issues
**Problem:** "Package not found" or version conflicts
```bash
# Solution: Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
**Problem:** TypeScript compilation errors
```bash
# Solution: Check TypeScript errors
cd backend
npm run build

# or

cd frontend
npm run build

# Fix errors based on output
```

## 📚 Development Tips

### Using Postman for API Testing
1. Download [Postman](https://www.postman.com/downloads/)
2. Import API endpoints
3. Test endpoints with tokens for auth

### Database Management
- View MongoDB data: Use MongoDB Compass GUI
- Connect to `mongodb://localhost:27017/quiz-maker`

### Code Quality
- Follow TypeScript conventions
- Use the provided ESLint configuration
- Keep components modular and reusable

### Environment-Specific Setup
For production deployment, update environment variables:
- Backend: Update JWT_SECRET, MONGODB_URI, NODE_ENV
- Frontend: Update REACT_APP_API_URL to production backend

## 🎯 Getting Help

- Check [README.md](README.md) for general information
- Review [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines
- Check browser console for frontend errors
- Check terminal output for backend errors
- Refer to component comments for implementation details

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

Happy coding! 🚀
