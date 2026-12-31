import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
export function Radio({
  className,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) {
  return (
    <input
      type="radio"
      className={cn('size-[18px] shrink-0 accent-primary disabled:opacity-50', className)}
      {...props}
    />
  );
}
