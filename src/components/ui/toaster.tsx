import { useToastStore } from './use-toast';
import { cn } from '@/utils/cn';

export const Toaster = () => {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  if (!toasts.length) return null;

  return (
    <div className="fixed inset-x-0 bottom-4 flex flex-col items-center space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'flex w-full max-w-sm items-start justify-between rounded-lg border px-4 py-3 shadow-lg',
            toast.variant === 'destructive'
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-slate-200 bg-white text-slate-900',
          )}
        >
          <div className="space-y-1">
            {toast.title && <div className="text-sm font-semibold">{toast.title}</div>}
            {toast.description && <div className="text-xs text-slate-600">{toast.description}</div>}
          </div>
          <button
            onClick={() => dismiss(toast.id)}
            className="ml-2 text-xs text-slate-400 hover:text-slate-600"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};
