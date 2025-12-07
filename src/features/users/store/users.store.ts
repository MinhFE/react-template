import { create } from 'zustand';
import type { User } from '../types/users.type';

type UsersState = {
  items: User[];
  isLoading: boolean;
  error?: string;
  setUsers: (users: User[]) => void;
  setLoading: (value: boolean) => void;
  setError: (msg?: string) => void;
};

export const useUsersStore = create<UsersState>((set) => ({
  items: [],
  isLoading: false,
  error: undefined,
  setUsers: (users) => set({ items: users }),
  setLoading: (value) => set({ isLoading: value }),
  setError: (msg) => set({ error: msg }),
}));
