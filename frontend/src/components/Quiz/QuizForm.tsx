import React, { useState } from 'react';
import { IQuestion } from '../../types';

interface QuizFormProps {
  onSubmit: (title: string, description: string, category: string, difficulty: string, questions: IQuestion[]) => Promise<void>;
  loading?: boolean;
  buttonText?: string;
  initialData?: any;
}

const QuizForm: React.FC<QuizFormProps> = ({
  onSubmit,
  loading = false,
  buttonText = 'Create Quiz',
  initialData,
}) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [category, setCategory] = useState(initialData?.category || '');
  const [difficulty, setDifficulty] = useState(initialData?.difficulty || 'medium');
  const [questions, setQuestions] = useState<IQuestion[]>(
    initialData?.questions || [{ questionText: '', options: [{text: '', isCorrect: false}, {text: '', isCorrect: false}], explanation: '' }]
  );
  const [error, setError] = useState('');

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { questionText: '', options: [{text: '', isCorrect: false}, {text: '', isCorrect: false}], explanation: '' },
    ]);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index: number, field: string, value: any) => {
    const updatedQuestions = [...questions];
    if (field === 'questionText') {
      updatedQuestions[index].questionText = value;
    } else if (field === 'explanation') {
      updatedQuestions[index].explanation = value;
    }
    setQuestions(updatedQuestions);
  };

  const addOption = (questionIdx: number) => {
    const updatedQuestions = [...questions];
    updatedQuestions[questionIdx].options.push({ text: '', isCorrect: false });
    setQuestions(updatedQuestions);
  };

  const removeOption = (questionIdx: number, optionIdx: number) => {
    const updatedQuestions = [...questions];
    updatedQuestions[questionIdx].options = updatedQuestions[questionIdx].options.filter(
      (_, i) => i !== optionIdx
    );
    setQuestions(updatedQuestions);
  };

  const updateOption = (
    questionIdx: number,
    optionIdx: number,
    field: string,
    value: any
  ) => {
    const updatedQuestions = [...questions];
    if (field === 'text') {
      updatedQuestions[questionIdx].options[optionIdx].text = value;
    } else if (field === 'isCorrect') {
      updatedQuestions[questionIdx].options[optionIdx].isCorrect = value;
    }
    setQuestions(updatedQuestions);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title || !description || !category || questions.length === 0) {
      setError('Please fill in all required fields');
      return;
    }

    for (const question of questions) {
      if (!question.questionText || question.options.length < 2) {
        setError('Each question must have text and at least 2 options');
        return;
      }

      if (!question.options.some((opt) => opt.isCorrect)) {
        setError('Each question must have a correct answer');
        return;
      }

      for (const option of question.options) {
        if (!option.text) {
          setError('All options must have text');
          return;
        }
      }
    }

    try {
      await onSubmit(title, description, category, difficulty, questions);
    } catch (err: any) {
      setError(err.message || 'Failed to save quiz');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Create a New Quiz</h2>

      {error && (
        <div className="bg-error-100 border border-error-400 text-error-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Quiz Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
            placeholder="e.g., General Knowledge Quiz"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Category *</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
            placeholder="e.g., History, Science, Technology"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Difficulty Level *</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-2">Description *</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
          placeholder="Describe your quiz..."
        />
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">Questions</h3>

        {questions.map((question, questionIdx) => (
          <div key={questionIdx} className="mb-6 p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-semibold">Question {questionIdx + 1}</h4>
              {questions.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeQuestion(questionIdx)}
                  className="bg-error-600 text-white px-3 py-1 rounded hover:bg-error-700"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Question Text *</label>
              <input
                type="text"
                value={question.questionText}
                onChange={(e) => updateQuestion(questionIdx, 'questionText', e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                placeholder="Enter your question"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Explanation</label>
              <textarea
                value={question.explanation || ''}
                onChange={(e) => updateQuestion(questionIdx, 'explanation', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                placeholder="Optional explanation for the answer"
              />
            </div>

            <div className="mb-4">
              <h5 className="text-md font-semibold mb-3">Options</h5>

              {question.options.map((option, optionIdx) => (
                <div key={optionIdx} className="flex gap-2 mb-2 items-start">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={option.text}
                      onChange={(e) => updateOption(questionIdx, optionIdx, 'text', e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                      placeholder={`Option ${optionIdx + 1}`}
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      checked={option.isCorrect}
                      onChange={(e) =>
                        updateOption(questionIdx, optionIdx, 'isCorrect', e.target.checked)
                      }
                      className="w-5 h-5"
                      title="Mark as correct answer"
                    />
                    <label className="text-sm text-gray-600">Correct</label>
                  </div>

                  {question.options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOption(questionIdx, optionIdx)}
                      className="bg-error-600 text-white px-2 py-1 rounded hover:bg-error-700 mt-2"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={() => addOption(questionIdx)}
                className="mt-2 bg-primary-600 text-white px-3 py-1 rounded hover:bg-primary-700"
              >
                + Add Option
              </button>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addQuestion}
          className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 mb-6"
        >
          + Add Question
        </button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-success-600 hover:bg-success-600 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:bg-gray-400"
      >
        {loading ? 'Saving...' : buttonText}
      </button>
    </form>
  );
};

export default QuizForm;
