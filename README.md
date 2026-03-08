# Online Quiz Maker Platform

A comprehensive web application that enables users to create and take quizzes with immediate feedback and score tracking.

## Features

### 🏠 Home Page
- Welcome message and introduction to the platform
- Quick navigation to create or take a quiz
- Display of recent quizzes

### 📝 Quiz Creation
- Intuitive form to create new quizzes
- Add multiple questions with multiple-choice options
- Mark correct answers
- Edit and delete quizzes
- Quiz preview before publishing

### ❓ Quiz Taking
- Display quiz questions one at a time
- Multiple-choice answer options
- Progress indicator
- Timer functionality (optional)

### 📊 Quiz Results
- Final score display with percentage
- Correct answers comparison
- Question-by-question review
- Performance metrics

### 📋 Quiz Listing
- Browse available quizzes
- Search and filter functionality
- Quiz categories and difficulty levels
- Number of questions and average rating

### 🔐 User Authentication
- User registration with email validation
- Secure login with password encryption
- JWT-based session management
- Password reset functionality
- User profile management

### 📱 Mobile Responsiveness
- Fully responsive design using Tailwind CSS
- Optimized for mobile, tablet, and desktop
- Touch-friendly interface
- Adaptive layouts

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls
- **React Context API** for state management

### Backend
- **Express.js** for REST API
- **Node.js** runtime
- **MongoDB** for database management
- **Mongoose** for schema validation
- **JWT** for authentication
- **Bcryptjs** for password hashing
- **Cors** for cross-origin requests
- **Dotenv** for environment configuration

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/quiz-maker
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://localhost:5000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

### Quizzes
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quizzes/:id` - Get quiz details
- `POST /api/quizzes` - Create new quiz
- `PUT /api/quizzes/:id` - Update quiz
- `DELETE /api/quizzes/:id` - Delete quiz

### Quiz Taking
- `POST /api/quizzes/:id/take` - Start taking quiz
- `POST /api/quizzes/:id/submit` - Submit quiz answers
- `GET /api/quizzes/:id/results` - Get quiz results

### User Results
- `GET /api/results` - Get user's quiz results
- `GET /api/results/:id` - Get specific result

## Usage

### Creating a Quiz
1. Sign up or login to your account
2. Click "Create Quiz" from the home page
3. Fill in quiz title, description, and difficulty level
4. Add questions with multiple-choice options
5. Select the correct answer for each question
6. Preview and publish the quiz

### Taking a Quiz
1. Browse available quizzes on the home page
2. Select a quiz to take
3. Read each question carefully
4. Select your answer from the options
5. Click "Next" to proceed to the next question
6. Submit your quiz when complete
7. View your score and review answers

### Viewing Results
1. Access your profile/results section
2. View history of completed quizzes
3. Track performance metrics
4. Compare with other users (leaderboard)

## Project Structure

```
Online-Quiz-Maker/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   ├── Quiz/
│   │   │   ├── Results/
│   │   │   └── Navigation/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── package.json
│   └── tailwind.config.js
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── services/
│   │   └── server.ts
│   ├── .env
│   └── package.json
└── README.md
```

## Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  email: String (unique),
  username: String,
  password: String (hashed),
  fullName: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Quiz Model
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  creator: ObjectId (reference to User),
  category: String,
  difficulty: Enum ['easy', 'medium', 'hard'],
  questions: [
    {
      _id: ObjectId,
      questionText: String,
      options: [{
        text: String,
        isCorrect: Boolean
      }],
      explanation: String
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

### Result Model
```javascript
{
  _id: ObjectId,
  user: ObjectId (reference to User),
  quiz: ObjectId (reference to Quiz),
  answers: [{
    questionId: ObjectId,
    selectedOption: String,
    isCorrect: Boolean
  }],
  score: Number,
  percentage: Number,
  completedAt: Date
}
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@quizmaker.com or open an issue in the repository.

## Roadmap

- [ ] Advanced analytics and statistics
- [ ] Leaderboard system
- [ ] Quiz sharing and collaboration
- [ ] Question banking
- [ ] Mobile app (React Native)
- [ ] Video support in questions
- [ ] Real-time collaborative quizzes
