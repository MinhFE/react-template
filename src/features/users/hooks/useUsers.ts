import { useEffect } from 'react';
import { fetchUsers } from '../api/users.api';
import { useUsersStore } from '../store/users.store';
import { useToast } from '@/components/ui/use-toast';

export const useUsers = () => {
  const { items, isLoading, error, setUsers, setLoading, setError } = useUsersStore();
  const { toast } = useToast();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await fetchUsers();
        setUsers(res);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch users');
        toast({
          title: 'Failed to fetch users',
          description: 'Please check the network or backend API configuration.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    if (!items.length && !isLoading && !error) {
      // initial load
      void load();
    }
  }, [items.length, isLoading, error, setUsers, setLoading, setError, toast]);

  return { users: items, isLoading, error };
};
