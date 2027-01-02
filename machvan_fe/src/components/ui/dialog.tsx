'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface DialogProps {
  open: boolean;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  tone?: 'primary' | 'danger';
  onClose: () => void;
  children: ReactNode;
  maxWidthClass?: string;
  dismissDisabled?: boolean;
  placement?: 'center' | 'right';
}

export function Dialog({
  open,
  title,
  subtitle,
  icon,
  tone = 'primary',
  onClose,
  children,
  maxWidthClass = 'max-w-[600px]',
  dismissDisabled = false,
  placement = 'center',
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const previous = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      previous?.focus();
    };
  }, [open]);
  if (!open) return null;

  if (placement === 'right') {
    return (
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        aria-modal="true"
        onCancel={(event) => {
          event.preventDefault();
          if (!dismissDisabled) onClose();
        }}
        className={cn(
          'my-0 mr-0 ml-auto h-dvh max-h-dvh w-[calc(100%-2rem)] overflow-y-auto rounded-l-panel bg-white p-6 shadow-xl backdrop:bg-ink/45',
          maxWidthClass,
        )}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id={titleId} className="text-lg font-bold text-primary-dark">
            {title}
          </h2>
          <button
            type="button"
            disabled={dismissDisabled}
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-lg p-1 text-muted hover:bg-soft disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </dialog>
    );
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault();
        if (!dismissDisabled) onClose();
      }}
      className={cn('mv-dialog', tone === 'danger' && 'mv-dialog-danger', maxWidthClass)}
    >
      <div className="mv-dialog-box">
        <div className="mv-dialog-head">
          {icon && (
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-white/90 text-xl font-extrabold text-ink"
            >
              {icon}
            </span>
          )}
          <div className="min-w-0 flex-1">
            {subtitle && (
              <small className="mb-0.5 block text-xs font-bold opacity-85">{subtitle}</small>
            )}
            <h2 id={titleId} className="text-lg leading-snug font-extrabold text-white">
              {title}
            </h2>
          </div>
          <button
            type="button"
            disabled={dismissDisabled}
            onClick={onClose}
            aria-label="Đóng"
            className="ml-auto grid size-[38px] shrink-0 place-items-center rounded-full bg-white/90 text-ink transition-colors hover:bg-white disabled:opacity-50"
          >
            <X className="size-[18px]" />
          </button>
        </div>
        <div className="mv-dialog-body">{children}</div>
      </div>
    </dialog>
  );
}
