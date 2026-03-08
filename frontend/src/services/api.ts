import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config: any) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth Services
export const authService = {
  register: async (email: string, username: string, password: string, fullName: string) => {
    const response = await api.post('/auth/register', {
      email,
      username,
      password,
      fullName,
    });
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
};

// Quiz Services
export const quizService = {
  getAllQuizzes: async (category?: string, difficulty?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (difficulty) params.append('difficulty', difficulty);
    if (search) params.append('search', search);

    const response = await api.get(`/quizzes?${params}`);
    return response.data;
  },

  getQuizById: async (id: string) => {
    const response = await api.get(`/quizzes/${id}`);
    return response.data;
  },

  createQuiz: async (quiz: any) => {
    const response = await api.post('/quizzes', quiz);
    return response.data;
  },

  updateQuiz: async (id: string, quiz: any) => {
    const response = await api.put(`/quizzes/${id}`, quiz);
    return response.data;
  },

  deleteQuiz: async (id: string) => {
    const response = await api.delete(`/quizzes/${id}`);
    return response.data;
  },
};

// Result Services
export const resultService = {
  submitQuiz: async (quizId: string, answers: any[]) => {
    const response = await api.post('/results/submit', {
      quizId,
      answers,
    });
    return response.data;
  },

  getUserResults: async () => {
    const response = await api.get('/results');
    return response.data;
  },

  getResultById: async (id: string) => {
    const response = await api.get(`/results/${id}`);
    return response.data;
  },

  getQuizStats: async (quizId: string) => {
    const response = await api.get(`/results/quiz/${quizId}/stats`);
    return response.data;
  },
};

export default api;
