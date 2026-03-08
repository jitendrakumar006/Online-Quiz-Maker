import React, { useState } from 'react';
import { IQuiz, IUserAnswer } from '../../types';

interface QuizTakingProps {
  quiz: IQuiz;
  onSubmit: (answers: IUserAnswer[]) => Promise<void>;
  loading?: boolean;
}

const QuizTaking: React.FC<QuizTakingProps> = ({ quiz, onSubmit, loading = false }) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  const currentQuestion = quiz.questions[currentQuestionIdx];
  const progress = ((currentQuestionIdx + 1) / quiz.questions.length) * 100;

  const handleSelectAnswer = (optionText: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion._id || currentQuestionIdx.toString()]: optionText,
    });
  };

  const handleNext = () => {
    if (currentQuestionIdx < quiz.questions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(currentQuestionIdx - 1);
    }
  };

  const handleSubmit = async () => {
    const answers = quiz.questions.map((question) => ({
      questionId: question._id?.toString() || '',
      selectedOption: selectedAnswers[question._id || quiz.questions.indexOf(question)] || '',
      isCorrect: false, // Will be calculated by backend
    }));

    await onSubmit(answers);
  };

  const isLastQuestion = currentQuestionIdx === quiz.questions.length - 1;
  const currentAnswer =
    selectedAnswers[currentQuestion._id || currentQuestionIdx.toString()] || '';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">{quiz.title}</h2>
        <div className="flex justify-between text-gray-600 mb-2">
          <span>
            Question {currentQuestionIdx + 1} of {quiz.questions.length}
          </span>
          <span className="text-sm font-semibold">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-6">{currentQuestion.questionText}</h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => (
            <label key={idx} className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition"
              style={{
                borderColor: currentAnswer === option.text ? '#0284c7' : '#d1d5db',
                backgroundColor: currentAnswer === option.text ? '#dbeafe' : '#ffffff',
              }}>
              <input
                type="radio"
                name={`question-${currentQuestionIdx}`}
                checked={currentAnswer === option.text}
                onChange={() => handleSelectAnswer(option.text)}
                className="w-4 h-4"
              />
              <span className="ml-3 font-medium">{option.text}</span>
            </label>
          ))}
        </div>
      </div>

      {currentQuestion.explanation && currentAnswer && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm font-semibold text-blue-900">Explanation:</p>
          <p className="text-blue-800 mt-1">{currentQuestion.explanation}</p>
        </div>
      )}

      <div className="flex justify-between gap-4">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIdx === 0}
          className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 rounded-lg transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>

        {!isLastQuestion ? (
          <button
            onClick={handleNext}
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Next →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 bg-success-600 hover:bg-success-700 text-white font-semibold py-2 rounded-lg transition disabled:bg-gray-400"
          >
            {loading ? 'Submitting...' : 'Submit Quiz'}
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizTaking;
