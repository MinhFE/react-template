import type { PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';

export const Card = ({ children, className }: PropsWithChildren<{ className?: string }>) => {
  return (
    <div className={cn('rounded-xl border bg-white p-6 shadow-sm', className)}>{children}</div>
  );
};
