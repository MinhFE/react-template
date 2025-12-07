import { Link } from 'react-router';

export const Page403 = () => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-slate-50">
      <h1 className="mb-2 text-3xl font-bold text-slate-900">403 - Forbidden</h1>
      <p className="mb-4 max-w-md text-center text-slate-600">
        You don&apos;t have permission to access this page. Please contact an administrator if you
        believe this is a mistake.
      </p>
      <Link
        to="/"
        className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Go home
      </Link>
    </div>
  );
};
