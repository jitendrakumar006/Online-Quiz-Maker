import mongoose, { Schema, Document } from 'mongoose';
import { IQuiz, IQuestion, IOption } from '../types';

const optionSchema = new Schema<IOption>(
  {
    text: {
      type: String,
      required: true,
    },
    isCorrect: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  { _id: false }
);

const questionSchema = new Schema<IQuestion>(
  {
    questionText: {
      type: String,
      required: true,
    },
    options: {
      type: [optionSchema],
      required: true,
      validate: {
        validator: function (options: IOption[]) {
          return options.length >= 2;
        },
        message: 'Must have at least 2 options',
      },
    },
    explanation: {
      type: String,
      default: '',
    },
  },
  { timestamps: false }
);

const quizSchema = new Schema<IQuiz>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    creator: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
    questions: {
      type: [questionSchema],
      required: true,
      validate: {
        validator: function (questions: IQuestion[]) {
          return questions.length > 0;
        },
        message: 'Quiz must have at least one question',
      },
    },
  },
  {
    timestamps: true,
  }
);

export const Quiz = mongoose.model<IQuiz>('Quiz', quizSchema);
