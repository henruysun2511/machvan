import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
export function Checkbox({
  className,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) {
  return (
    <input
      type="checkbox"
      className={cn('size-[18px] shrink-0 rounded accent-primary disabled:opacity-50', className)}
      {...props}
    />
  );
}
