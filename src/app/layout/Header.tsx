import { useAuthStore } from '@/store/auth.store';

export const Header = () => {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-3 shadow-sm">
      <div className="font-semibold">React Admin Template</div>
      <div className="flex items-center gap-3 text-sm">
        {user ? (
          <>
            <span>{user.name}</span>
            <button
              onClick={logout}
              className="rounded-md border px-2 py-1 text-xs hover:bg-slate-100"
            >
              Logout
            </button>
          </>
        ) : (
          <span className="text-slate-500">Not signed in</span>
        )}
      </div>
    </header>
  );
};
