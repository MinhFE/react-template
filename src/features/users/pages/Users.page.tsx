import { useUsers } from '../hooks/useUsers';

import { Card } from '@/components/ui/card';
import { formatDate } from '@/utils/date';

export const UsersPage = () => {
  const { users, isLoading, error } = useUsers();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Users</h1>
      <Card>
        {isLoading && <div className="text-sm text-slate-500">Loading...</div>}
        {error && <div className="text-sm text-red-500">{error}</div>}
        {!isLoading && !error && (
          <table className="mt-2 w-full text-left text-sm">
            <thead>
              <tr className="border-b text-xs text-slate-500 uppercase">
                <th className="py-2">Name</th>
                <th className="py-2">Email</th>
                <th className="py-2">Created at</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b last:border-none">
                  <td className="py-2">{u.name}</td>
                  <td className="py-2">{u.email}</td>
                  <td className="py-2 text-xs text-slate-500">{formatDate(u.createdAt)}</td>
                </tr>
              ))}
              {!users.length && (
                <tr>
                  <td className="py-4 text-sm text-slate-500" colSpan={3}>
                    No users yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
};
