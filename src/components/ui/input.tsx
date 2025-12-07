import type { InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = ({ className, ...rest }: InputProps) => {
  return (
    <input
      className={cn(
        'w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm outline-none',
        'focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10',
        className,
      )}
      {...rest}
    />
  );
};
