import type { FallbackProps } from 'react-error-boundary';

export const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-red-50 p-4">
      <div className="max-w-lg rounded-lg border border-red-200 bg-white p-6 shadow-md">
        <h1 className="mb-2 text-xl font-semibold text-red-700">Something went wrong</h1>
        <pre className="mb-4 max-h-60 overflow-auto rounded bg-slate-900 p-3 text-xs text-red-100">
          {error?.stack ?? error?.message}
        </pre>
        <button
          onClick={resetErrorBoundary}
          className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Try again
        </button>
      </div>
    </div>
  );
};
