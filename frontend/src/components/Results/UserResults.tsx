import React, { useState, useEffect } from 'react';
import { resultService } from '../../services/api';
import { IResult } from '../../types';
import { useNavigate } from 'react-router-dom';

const UserResults: React.FC = () => {
  const [results, setResults] = useState<IResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const data = await resultService.getUserResults();
      setResults(data.results);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch results');
    } finally {
      setLoading(false);
    }
  };

  const getResultColor = (percentage: number) => {
    if (percentage >= 80) return 'text-success-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-error-600';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold">Loading results...</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold mb-2">My Results</h1>
          <p className="text-gray-600">Total quizzes completed: <span className="font-bold">{results.length}</span></p>
        </div>

        {error && (
          <div className="bg-error-100 border border-error-400 text-error-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {results.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 mb-4">You haven't completed any quizzes yet.</p>
            <button
              onClick={() => navigate('/')}
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-6 rounded-lg"
            >
              Browse Quizzes
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {results.map((result) => (
              <div key={result._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800">{result.quiz?.title}</h3>
                    <p className="text-gray-600 text-sm">
                      Completed on {new Date(result.completedAt || '').toLocaleDateString()}
                    </p>
                  </div>

                  <div className={`text-right ${getResultColor(result.percentage)}`}>
                    <div className="text-3xl font-bold">{result.percentage}%</div>
                    <div className="text-sm">
                      {result.score} / {result.totalQuestions}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/quiz/${result.quiz?._id}`)}
                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 rounded transition"
                  >
                    Retake Quiz
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserResults;
