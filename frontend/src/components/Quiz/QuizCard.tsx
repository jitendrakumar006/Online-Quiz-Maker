import React from 'react';
import { Link } from 'react-router-dom';
import { IQuiz } from '../../types';

interface QuizCardProps {
  quiz: IQuiz;
  onDelete?: (id: string) => void;
  isCreator?: boolean;
}

const QuizCard: React.FC<QuizCardProps> = ({ quiz, onDelete, isCreator = false }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold text-gray-800 flex-1">{quiz.title}</h3>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getDifficultyColor(quiz.difficulty)}`}>
          {quiz.difficulty.toUpperCase()}
        </span>
      </div>

      <p className="text-gray-600 mb-3">{quiz.description}</p>

      <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
        <span className="bg-gray-100 px-3 py-1 rounded">{quiz.category}</span>
        <span>{quiz.questions?.length || 0} questions</span>
      </div>

      {quiz.creator && (
        <p className="text-sm text-gray-600 mb-4">By: <span className="font-semibold">{quiz.creator?.username}</span></p>
      )}

      <div className="flex gap-2">
        <Link
          to={`/take-quiz/${quiz._id}`}
          className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-4 rounded-lg transition text-center"
        >
          Take Quiz
        </Link>

        {isCreator && (
          <>
            <Link
              to={`/edit-quiz/${quiz._id}`}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition text-center"
            >
              Edit
            </Link>
            <button
              onClick={() => onDelete?.(quiz._id || '')}
              className="bg-error-600 hover:bg-error-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
