import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IResult } from '../../types';

interface QuizResultsProps {
  result: IResult;
}

const QuizResults: React.FC<QuizResultsProps> = ({ result }) => {
  const navigate = useNavigate();
  const getResultColor = (percentage: number) => {
    if (percentage >= 80) return 'text-success-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-error-600';
  };

  const getResultMessage = (percentage: number) => {
    if (percentage >= 90) return 'Outstanding! Perfect or near-perfect!';
    if (percentage >= 80) return 'Great job! You did very well!';
    if (percentage >= 70) return 'Good! Keep practicing!';
    if (percentage >= 60) return 'Not bad! More practice needed!';
    return 'Keep trying! You can do better!';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Quiz Completed!</h2>

      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">{result.quiz?.title}</h3>

        <div className={`text-6xl font-bold mb-4 ${getResultColor(result.percentage)}`}>
          {result.percentage}%
        </div>

        <div className="text-2xl font-semibold text-gray-800 mb-2">
          {result.score} / {result.totalQuestions}
        </div>

        <p className="text-lg text-gray-600">{getResultMessage(result.percentage)}</p>
      </div>

      <div className="mb-8">
        <h4 className="text-xl font-semibold mb-4">Answer Review</h4>

        <div className="space-y-3">
          {result.answers.map((answer, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg border-2 ${
                answer.isCorrect
                  ? 'bg-success-50 border-success-300'
                  : 'bg-error-50 border-error-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Question {idx + 1}</span>
                <span
                  className={`text-sm font-bold px-3 py-1 rounded ${
                    answer.isCorrect
                      ? 'bg-success-200 text-success-800'
                      : 'bg-error-200 text-error-800'
                  }`}
                >
                  {answer.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                </span>
              </div>

              <p className="text-gray-800">
                <span className="font-semibold">Your answer:</span> {answer.selectedOption}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => navigate('/')}
          className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Back to Home
        </button>

        <button
          onClick={() => navigate('/my-results')}
          className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 rounded-lg transition"
        >
          View All Results
        </button>
      </div>
    </div>
  );
};

export default QuizResults;
