const TOKEN_KEY = import.meta.env.VITE_TOKEN_STORAGE_KEY ?? 'react_admin_token';

export type AuthTokens = {
  accessToken: string;
  refreshToken?: string;
};

export const saveTokens = (tokens: AuthTokens) => {
  localStorage.setItem(TOKEN_KEY, JSON.stringify(tokens));
};

export const loadTokens = (): AuthTokens | null => {
  const raw = localStorage.getItem(TOKEN_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthTokens;
  } catch {
    return null;
  }
};

export const clearTokens = () => {
  localStorage.removeItem(TOKEN_KEY);
};
