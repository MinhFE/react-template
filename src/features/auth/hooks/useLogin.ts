import { useState } from 'react';
import { loginRequest } from '../api/auth.api';
import type { LoginPayload } from '../types/auth.type';
import { useToast } from '@/components/ui/use-toast';
import { useAuthStore } from '@/store/auth.store';

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const { toast } = useToast();

  const handleLogin = async (payload: LoginPayload) => {
    try {
      setIsLoading(true);
      const data = await loginRequest(payload);
      login({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      });
      toast({
        title: 'Login successful',
        description: `Welcome back, ${data.user.name}`,
      });
    } catch (error) {
      console.error(error);
      toast({
        title: 'Login failed',
        description: 'Please check your credentials and try again.',
        variant: 'destructive',
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { login: handleLogin, isLoading };
};
