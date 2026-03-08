import { Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  username: string;
  password: string;
  fullName: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IOption {
  text: string;
  isCorrect: boolean;
}

export interface IQuestion extends Document {
  questionText: string;
  options: IOption[];
  explanation?: string;
}

export interface IQuiz extends Document {
  title: string;
  description: string;
  creator: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questions: IQuestion[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUserAnswer {
  questionId: string;
  selectedOption: string;
  isCorrect: boolean;
}

export interface IResult extends Document {
  user: string;
  quiz: string;
  answers: IUserAnswer[];
  score: number;
  percentage: number;
  completedAt?: Date;
}

export interface IAuthRequest {
  userId?: string;
  email?: string;
}
