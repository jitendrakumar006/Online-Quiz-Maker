# 🚀 Quick Start Guide - Online Quiz Maker

## Prerequisites
- Node.js (v14+)
- MongoDB running locally

## 5 Minute Setup

### 1. Install All Dependencies (2 min)
```bash
npm run install-all
```

### 2. Start MongoDB
```bash
# Keep this running in a terminal
mongod
```

### 3. Start Backend (Terminal 1)
```bash
npm run dev-backend
# Shows: "Server is running on port 5000"
```

### 4. Start Frontend (Terminal 2)
```bash
npm run dev-frontend
# Opens http://localhost:3000 automatically
```

### 5. Create Account & Start
- Go to http://localhost:3000
- Click "Register"
- Fill in details and create account
- Start creating or taking quizzes!

## That's It! 🎉

### Useful Commands

**All together:**
```bash
cd backend && npm run dev
# In another terminal:
cd frontend && npm start
```

**Build for production:**
```bash
npm run build
```

**Backend only:**
```bash
npm run dev-backend
```

**Frontend only:**
```bash
npm run dev-frontend
```

## Project URLs
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

## Key Features Ready to Use
✅ User Registration & Login  
✅ Create Quizzes  
✅ Take Quizzes  
✅ View Results  
✅ Browse Quizzes  
✅ Mobile Responsive  

## Troubleshooting

**MongoDB not connecting?**
- Make sure `mongod` is running
- Check connection string in `backend/.env`

**Port in use?**
- Change PORT in `backend/.env`
- Or kill process: `lsof -ti:5000 | xargs kill -9` (macOS/Linux)

**Dependencies not installing?**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## Next Steps
- Check [SETUP.md](SETUP.md) for detailed guide
- Read [README.md](README.md) for full documentation
- See [CONTRIBUTING.md](CONTRIBUTING.md) for contributing

---

Happy Quizzing! 📚🎯
