import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'solid' | 'outline';
  }
>;

export const Button = ({ children, className, variant = 'solid', ...rest }: ButtonProps) => {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors',
        variant === 'solid' && 'bg-slate-900 text-white hover:bg-slate-800 disabled:bg-slate-400',
        variant === 'outline' &&
          'border border-slate-300 text-slate-900 hover:bg-slate-100 disabled:opacity-60',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
};
