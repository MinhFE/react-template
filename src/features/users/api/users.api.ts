import type { User } from '../types/users.type';
import { api } from '@/services/axiosClient';

export const fetchUsers = async (): Promise<User[]> => {
  const response = await api.get<User[]>('/users');
  return response.data;
};
