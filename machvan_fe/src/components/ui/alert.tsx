import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
const tones = {
  info: 'bg-folder-pale text-primary-dark',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
};
export function Alert({
  tone = 'info',
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { tone?: keyof typeof tones }) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn('rounded-control px-4 py-3 text-sm', tones[tone], className)}
      {...props}
    />
  );
}
