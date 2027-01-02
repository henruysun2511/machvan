'use client';

import { useEffect } from 'react';
import { cn } from '@/lib/cn';

export interface ToastProps {
  open: boolean;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onClose?: () => void;
  durationMs?: number;
  className?: string;
}

export function Toast({
  open,
  message,
  actionLabel,
  onAction,
  onClose,
  durationMs = 4000,
  className,
}: ToastProps) {
  useEffect(() => {
    if (!open || !onClose || durationMs <= 0) return;
    const timer = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timer);
  }, [open, onClose, durationMs, message]);

  if (!open) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-50 flex max-w-[calc(100%-2rem)] items-center gap-3.5 rounded-[14px] bg-ink px-3.5 py-2.5 text-sm text-white shadow-xl',
        className,
      )}
    >
      <span className="min-w-0 flex-1">{message}</span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="min-h-8 shrink-0 font-extrabold text-folder-pale hover:underline"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
