import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { quizService } from '../services/api';
import QuizCard from '../components/Quiz/QuizCard';
import { IQuiz } from '../types';
import { useAuth } from '../context/AuthContext';

const HomePage: React.FC = () => {
  const [quizzes, setQuizzes] = useState<IQuiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchQuizzes();
  }, [categoryFilter, difficultyFilter, searchTerm]);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      const data = await quizService.getAllQuizzes(categoryFilter, difficultyFilter, searchTerm);
      setQuizzes(data.quizzes);

      // Extract unique categories
      const uniqueCategories = [...new Set(data.quizzes.map((q: IQuiz) => q.category))];
      setCategories(uniqueCategories as string[]);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch quizzes');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary-50 to-primary-100 min-h-screen">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Quiz Maker</h1>
          <p className="text-xl mb-8 opacity-90">
            Create engaging quizzes and test your knowledge with our interactive platform
          </p>

          {!isAuthenticated ? (
            <div className="flex gap-4">
              <button
                onClick={() => navigate('/login')}
                className="bg-white text-primary-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="bg-primary-700 font-semibold px-6 py-3 rounded-lg hover:bg-primary-800 transition"
              >
                Register
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate('/create-quiz')}
              className="bg-success-600 font-semibold px-6 py-3 rounded-lg hover:bg-success-700 transition"
            >
              + Create a Quiz
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Find Quizzes</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Search</label>
              <input
                type="text"
                placeholder="Search quizzes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Difficulty</label>
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
              >
                <option value="">All Levels</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-error-100 border border-error-400 text-error-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-xl font-semibold">Loading quizzes...</div>
          </div>
        ) : quizzes.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-xl mb-4">No quizzes found</p>
            {!isAuthenticated && (
              <p className="text-gray-600 mb-4">
                <button
                  onClick={() => navigate('/register')}
                  className="text-primary-600 hover:underline font-semibold"
                >
                  Register
                </button>
                {' '}to create your first quiz!
              </p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => (
              <QuizCard key={quiz._id} quiz={quiz} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
