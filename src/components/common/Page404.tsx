import { Link } from 'react-router';

export const Page404 = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
      <h1 className="mb-2 text-4xl font-bold text-slate-900">404</h1>
      <p className="mb-4 text-slate-600">The page you are looking for could not be found.</p>
      <Link
        to="/"
        className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Go home
      </Link>
    </div>
  );
};
