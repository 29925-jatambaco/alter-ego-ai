import axios from 'axios';
import type {
  User,
  CreateUserRequest,
  FormResponse,
  SubmitFormRequest,
  Category,
  PsychologicalProfile,
  DashboardStats,
  ProgressData,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User endpoints
export const createUser = async (data: CreateUserRequest): Promise<User> => {
  const response = await api.post<User>('/api/forms/users', data);
  return response.data;
};

export const getUser = async (userId: number): Promise<User> => {
  const response = await api.get<User>(`/api/forms/users/${userId}`);
  return response.data;
};

// Form endpoints
export const getCategories = async (): Promise<{ categories: Category[] }> => {
  const response = await api.get<{ categories: Category[] }>('/api/forms/categories');
  return response.data;
};

export const submitFormResponse = async (data: SubmitFormRequest): Promise<FormResponse> => {
  const response = await api.post<FormResponse>('/api/forms/responses', data);
  return response.data;
};

export const getUserResponses = async (userId: number): Promise<FormResponse[]> => {
  const response = await api.get<FormResponse[]>(`/api/forms/users/${userId}/responses`);
  return response.data;
};

// Profile endpoints
export const getProfile = async (userId: number): Promise<PsychologicalProfile> => {
  const response = await api.get<PsychologicalProfile>(`/api/profile/users/${userId}`);
  return response.data;
};

export const getEmotionTimeline = async (userId: number) => {
  const response = await api.get(`/api/profile/users/${userId}/emotions`);
  return response.data;
};

export const getPersonalityTraits = async (userId: number) => {
  const response = await api.get(`/api/profile/users/${userId}/traits`);
  return response.data;
};

export const getRecommendations = async (userId: number) => {
  const response = await api.get(`/api/profile/users/${userId}/recommendations`);
  return response.data;
};

// Dashboard endpoints
export const getDashboardStats = async (userId: number): Promise<DashboardStats> => {
  const response = await api.get<DashboardStats>(`/api/dashboard/users/${userId}/stats`);
  return response.data;
};

export const getProgressData = async (userId: number): Promise<ProgressData> => {
  const response = await api.get<ProgressData>(`/api/dashboard/users/${userId}/progress`);
  return response.data;
};

// Health check
export const healthCheck = async (): Promise<{ status: string }> => {
  const response = await api.get('/health');
  return response.data;
};

export default api;
