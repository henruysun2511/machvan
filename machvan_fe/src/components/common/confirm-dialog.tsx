'use client';

import type { ReactNode } from 'react';
import { Button, Dialog } from '@/components/ui';

type ConfirmTone = 'danger' | 'info' | 'success';

const toneSymbols: Record<ConfirmTone, string> = {
  danger: '!',
  info: '→',
  success: '✓',
};

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  isPending?: boolean;
  tone?: ConfirmTone;
  icon?: ReactNode;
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
  tone = 'danger',
  icon,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      title={title}
      icon={icon ?? toneSymbols[tone]}
      tone={tone === 'danger' ? 'danger' : 'primary'}
      onClose={onClose}
      maxWidthClass="max-w-md"
      dismissDisabled={isPending}
    >
      <div className="text-sm text-muted">{description}</div>

      <div className="mt-6 flex justify-end gap-2">
        <Button variant="secondary" disabled={isPending} onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button
          variant={tone === 'danger' ? 'danger' : 'primary'}
          loading={isPending}
          onClick={onConfirm}
        >
          {isPending ? 'Đang xử lý...' : confirmLabel}
        </Button>
      </div>
    </Dialog>
  );
}
