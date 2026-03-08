import express from 'express';
import {
  submitQuizAnswers,
  getUserResults,
  getResultById,
  getQuizStats,
} from '../controllers/resultController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.post('/submit', authMiddleware, submitQuizAnswers);
router.get('/', authMiddleware, getUserResults);
router.get('/:id', authMiddleware, getResultById);
router.get('/quiz/:quizId/stats', getQuizStats);

export default router;
