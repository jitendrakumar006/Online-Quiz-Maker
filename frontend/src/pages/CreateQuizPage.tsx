import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QuizForm from '../components/Quiz/QuizForm';
import { quizService } from '../services/api';
import { IQuestion } from '../types';

const CreateQuizPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCreateQuiz = async (
    title: string,
    description: string,
    category: string,
    difficulty: string,
    questions: IQuestion[]
  ) => {
    setLoading(true);
    try {
      await quizService.createQuiz({
        title,
        description,
        category,
        difficulty,
        questions,
      });

      alert('Quiz created successfully!');
      navigate('/');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to create quiz');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen p-4 py-12">
      <QuizForm onSubmit={handleCreateQuiz} loading={loading} buttonText="Create Quiz" />
    </div>
  );
};

export default CreateQuizPage;
