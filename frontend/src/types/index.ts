export interface IUser {
  _id?: string;
  email: string;
  username: string;
  fullName: string;
}

export interface IOption {
  text: string;
  isCorrect?: boolean;
}

export interface IQuestion {
  _id?: string;
  questionText: string;
  options: IOption[];
  explanation?: string;
}

export interface IQuiz {
  _id?: string;
  title: string;
  description: string;
  creator?: IUser;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questions: IQuestion[];
  createdAt?: string;
  updatedAt?: string;
}

export interface IUserAnswer {
  questionId: string;
  selectedOption: string;
  isCorrect?: boolean;
}

export interface IResult {
  _id?: string;
  user?: IUser;
  quiz?: IQuiz;
  answers: IUserAnswer[];
  score: number;
  percentage: number;
  completedAt?: string;
  totalQuestions?: number;
}

export interface IAuthContextType {
  user: IUser | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, username: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
}
