import { Request, Response } from 'express';
import { Result } from '../models/Result';
import { Quiz } from '../models/Quiz';
import { IResult, IUserAnswer } from '../types';

interface ResultRequest extends Request {
  body: {
    quizId?: string;
    answers?: any[];
  } & Partial<IResult>;
  userId?: string;
  params: {
    id?: string;
    quizId?: string;
  };
}

export const submitQuizAnswers = async (req: ResultRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { quizId, answers } = req.body;

    if (!quizId || !answers) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    let score = 0;
    const evaluatedAnswers: IUserAnswer[] = [];

    quiz.questions.forEach((question: any) => {
      const userAnswer = answers.find((ans: any) => ans.questionId === question._id.toString());

      if (userAnswer) {
        const correctOption = question.options.find((opt: any) => opt.isCorrect);
        const isCorrect = userAnswer.selectedOption === correctOption.text;

        if (isCorrect) {
          score++;
        }

        evaluatedAnswers.push({
          questionId: question._id.toString(),
          selectedOption: userAnswer.selectedOption,
          isCorrect,
        });
      }
    });

    const percentage = (score / quiz.questions.length) * 100;

    const result = new Result({
      user: req.userId,
      quiz: quizId,
      answers: evaluatedAnswers,
      score,
      percentage: Math.round(percentage),
    });

    await result.save();
    await result.populate('quiz', 'title');

    res.status(201).json({
      message: 'Quiz submitted successfully',
      result: {
        ...result.toObject(),
        totalQuestions: quiz.questions.length,
      },
    });
  } catch (error) {
    console.error('Submit quiz error:', error);
    res.status(500).json({ message: 'Failed to submit quiz', error });
  }
};

export const getUserResults = async (req: ResultRequest, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const results = await Result.find({ user: req.userId })
      .populate('quiz', 'title description')
      .sort({ completedAt: -1 })
      .lean()
      .exec();

    res.json({ results, total: results.length });
  } catch (error) {
    console.error('Get user results error:', error);
    res.status(500).json({ message: 'Failed to fetch results', error });
  }
};

export const getResultById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await Result.findById(id)
      .populate('quiz')
      .populate('user', 'username email')
      .lean()
      .exec();

    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }

    res.json({ result });
  } catch (error) {
    console.error('Get result error:', error);
    res.status(500).json({ message: 'Failed to fetch result', error });
  }
};

export const getQuizStats = async (req: ResultRequest, res: Response) => {
  try {
    const { quizId } = req.params;

    const results = await Result.find({ quiz: quizId }).lean().exec();

    if (results.length === 0) {
      return res.json({
        quizId,
        totalAttempts: 0,
        averageScore: 0,
        averagePercentage: 0,
      });
    }

    const totalScore = results.reduce((acc: number, result: any) => acc + result.score, 0);
    const averagePercentage =
      results.reduce((acc: number, result: any) => acc + result.percentage, 0) / results.length;

    res.json({
      quizId,
      totalAttempts: results.length,
      averageScore: (totalScore / results.length).toFixed(2),
      averagePercentage: Math.round(averagePercentage),
    });
  } catch (error) {
    console.error('Get quiz stats error:', error);
    res.status(500).json({ message: 'Failed to fetch stats', error });
  }
};
