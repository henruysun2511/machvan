'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface DialogProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  maxWidthClass?: string;
  dismissDisabled?: boolean;
  placement?: 'center' | 'right';
}

export function Dialog({
  open,
  title,
  onClose,
  children,
  maxWidthClass = 'max-w-lg',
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
        'm-auto max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-panel bg-white p-6 shadow-xl backdrop:bg-ink/45',
        placement === 'right' && 'my-0 mr-0 ml-auto h-dvh max-h-dvh rounded-r-none',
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
          className="rounded-lg p-1 text-muted hover:bg-soft hover:text-muted disabled:opacity-50"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
