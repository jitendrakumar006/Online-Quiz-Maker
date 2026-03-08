import mongoose, { Schema, Document } from 'mongoose';
import { IResult, IUserAnswer } from '../types';

const userAnswerSchema = new Schema<IUserAnswer>(
  {
    questionId: {
      type: String,
      required: true,
    },
    selectedOption: {
      type: String,
      required: true,
    },
    isCorrect: {
      type: Boolean,
      required: true,
    },
  },
  { _id: false }
);

const resultSchema = new Schema<IResult>(
  {
    user: {
      type: String,
      required: true,
    },
    quiz: {
      type: String,
      required: true,
    },
    answers: {
      type: [userAnswerSchema],
      required: true,
    },
    score: {
      type: Number,
      required: true,
    },
    percentage: {
      type: Number,
      required: true,
    },
    completedAt: {
      type: Date,
      default: () => new Date(),
    },
  },
  {
    timestamps: true,
  }
);

export const Result = mongoose.model<IResult>('Result', resultSchema);
