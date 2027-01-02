import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface StatePanelProps {
  illustration: string;
  title: string;
  message?: string;
  action?: ReactNode;
  role?: 'status' | 'alert';
  className?: string;
}

export function StatePanel({
  illustration,
  title,
  message,
  action,
  role,
  className,
}: StatePanelProps) {
  return (
    <div
      role={role}
      className={cn(
        'flex flex-col items-center bg-white px-5 py-7 text-center',
        className,
      )}
    >
      <Image
        src={'/illustrations/' + illustration + '.svg'}
        width={160}
        height={130}
        alt=""
        unoptimized
        className="h-auto w-44 max-w-full"
      />
      <h2 className="mt-4 text-base font-extrabold text-ink">{title}</h2>
      {message && (
        <p className="mt-2 max-w-[300px] text-[13px] leading-relaxed text-muted">{message}</p>
      )}
      {action && (
        <div className="mt-auto flex flex-wrap justify-center gap-2 pt-4">{action}</div>
      )}
    </div>
  );
}
