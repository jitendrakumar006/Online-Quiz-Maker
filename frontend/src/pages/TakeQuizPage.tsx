import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { quizService, resultService } from '../services/api';
import { IQuiz } from '../types';
import QuizTaking from '../components/Quiz/QuizTaking';
import QuizResults from '../components/Results/QuizResults';

const TakeQuizPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<IQuiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuiz();
  }, [id]);

  const fetchQuiz = async () => {
    try {
      if (!id) return;
      setLoading(true);
      const data = await quizService.getQuizById(id);
      setQuiz(data.quiz);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuiz = async (answers: any[]) => {
    try {
      if (!id) return;
      const data = await resultService.submitQuiz(id, answers);
      setResult(data.result);
      setSubmitted(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit quiz');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold">Loading quiz...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-error-100 border border-error-400 text-error-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
        <button
          onClick={() => navigate('/')}
          className="bg-primary-600 text-white px-4 py-2 rounded"
        >
          Back to Home
        </button>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Quiz not found</p>
          <button
            onClick={() => navigate('/')}
            className="bg-primary-600 text-white px-4 py-2 rounded"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-4 py-12">
      {submitted && result ? (
        <QuizResults result={result} />
      ) : (
        <QuizTaking quiz={quiz} onSubmit={handleSubmitQuiz} />
      )}
    </div>
  );
};

export default TakeQuizPage;
