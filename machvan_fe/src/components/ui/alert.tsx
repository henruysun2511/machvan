import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
const tones = {
  info: 'bg-folder-pale text-primary-dark',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-danger',
};
const defaultIcons: Record<keyof typeof tones, string> = {
  info: 'i',
  success: '✓',
  warning: '!',
  danger: '×',
};
export function Alert({
  tone = 'info',
  icon,
  showIcon = false,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  tone?: keyof typeof tones;
  icon?: ReactNode;
  showIcon?: boolean;
}) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-2.5 rounded-[14px] px-3.5 py-3 text-sm',
        tones[tone],
        className,
      )}
      {...props}
    >
      {(showIcon || icon !== undefined) && (
        <b aria-hidden="true" className="shrink-0 font-extrabold">
          {icon ?? defaultIcons[tone]}
        </b>
      )}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
