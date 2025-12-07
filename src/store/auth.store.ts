import { create } from 'zustand';
import type { Role } from '@/utils/permissions';
import { clearTokens, loadTokens, saveTokens } from '@/utils/storage';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  roles: Role[];
};

type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (payload: { user: AuthUser; accessToken: string; refreshToken?: string }) => void;
  logout: () => void;
  setTokens: (tokens: { accessToken: string; refreshToken?: string }) => void;
};

const initTokens = loadTokens();

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: initTokens?.accessToken ?? null,
  refreshToken: initTokens?.refreshToken ?? null,
  isAuthenticated: Boolean(initTokens?.accessToken),
  login: ({ user, accessToken, refreshToken }) => {
    set({
      user,
      accessToken,
      refreshToken: refreshToken ?? null,
      isAuthenticated: true,
    });
    saveTokens({ accessToken, refreshToken });
  },
  logout: () => {
    clearTokens();
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
    });
  },
  setTokens: ({ accessToken, refreshToken }) => {
    set((state) => ({
      accessToken,
      refreshToken: refreshToken ?? state.refreshToken,
    }));
    saveTokens({ accessToken, refreshToken });
  },
}));
