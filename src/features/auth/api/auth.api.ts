import type { LoginPayload, LoginResponse } from '../types/auth.type';
import { api } from '@/services/axiosClient';

export const loginRequest = async (payload: LoginPayload) => {
  const response = await api.post<LoginResponse>('/auth/login', payload);
  return response.data;
};
