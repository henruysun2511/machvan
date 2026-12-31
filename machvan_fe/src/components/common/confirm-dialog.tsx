'use client';

import type { ReactNode } from 'react';
import { Button, Dialog } from '@/components/ui';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  isPending?: boolean;
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Xác nhận',
  cancelLabel = 'Hủy',
  isPending = false,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      title={title}
      onClose={onClose}
      maxWidthClass="max-w-md"
      dismissDisabled={isPending}
    >
      <div className="text-sm text-slate-600">{description}</div>

      <div className="mt-6 flex justify-end gap-2">
        <Button variant="secondary" disabled={isPending} onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button variant="danger" disabled={isPending} onClick={onConfirm}>
          {isPending ? 'Đang xử lý...' : confirmLabel}
        </Button>
      </div>
    </Dialog>
  );
}
