import { Request, Response } from 'express';
import { Quiz } from '../models/Quiz';
import { IQuiz } from '../types';

interface QuizRequest extends Request {
  body: Partial<IQuiz>;
  userId?: string;
  params: {
    id?: string;
  };
}

export const getAllQuizzes = async (req: Request, res: Response) => {
  try {
    const { category, difficulty, search } = req.query;

    let query: any = {};

    if (category) {
      query.category = category;
    }
    if (difficulty) {
      query.difficulty = difficulty;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const quizzes = await Quiz.find(query)
      .populate('creator', 'username fullName')
      .select('-questions.*.isCorrect -questions.*.explanation')
      .lean()
      .exec();

    res.json({ quizzes, total: quizzes.length });
  } catch (error) {
    console.error('Get quizzes error:', error);
    res.status(500).json({ message: 'Failed to fetch quizzes', error });
  }
};

export const getQuizById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const quiz = await Quiz.findById(id)
      .populate('creator', 'username fullName')
      .lean()
      .exec();

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.json({ quiz });
  } catch (error) {
    console.error('Get quiz error:', error);
    res.status(500).json({ message: 'Failed to fetch quiz', error });
  }
};

export const createQuiz = async (req: QuizRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { title, description, category, difficulty, questions } = req.body;

    if (!title || !description || !category || !questions) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ message: 'Quiz must have at least one question' });
    }

    const newQuiz = new Quiz({
      title,
      description,
      category,
      difficulty: difficulty || 'medium',
      questions,
      creator: req.userId,
    });

    await newQuiz.save();
    await newQuiz.populate('creator', 'username fullName');

    res.status(201).json({
      message: 'Quiz created successfully',
      quiz: newQuiz,
    });
  } catch (error) {
    console.error('Create quiz error:', error);
    res.status(500).json({ message: 'Failed to create quiz', error });
  }
};

export const updateQuiz = async (req: QuizRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { id } = req.params;
    const quiz = await Quiz.findById(id);

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    if (quiz.creator.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized to update this quiz' });
    }

    Object.assign(quiz, req.body);
    await quiz.save();

    res.json({
      message: 'Quiz updated successfully',
      quiz,
    });
  } catch (error) {
    console.error('Update quiz error:', error);
    res.status(500).json({ message: 'Failed to update quiz', error });
  }
};

export const deleteQuiz = async (req: QuizRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { id } = req.params;
    const quiz = await Quiz.findById(id);

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    if (quiz.creator.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized to delete this quiz' });
    }

    await Quiz.findByIdAndDelete(id);

    res.json({ message: 'Quiz deleted successfully' });
  } catch (error) {
    console.error('Delete quiz error:', error);
    res.status(500).json({ message: 'Failed to delete quiz', error });
  }
};
