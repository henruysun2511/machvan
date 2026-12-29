import { cn } from '@/lib/cn';
import type { ProductStatus } from '../types/product.types';

const STATUS_CONFIG: Record<
  ProductStatus,
  { label: string; className: string }
> = {
  draft: {
    label: 'Nháp',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  active: {
    label: 'Đang bán',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  archived: {
    label: 'Lưu trữ',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
};

export function ProductStatusBadge({ status }: { status: ProductStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        cfg.className,
      )}
    >
      {cfg.label}
    </span>
  );
}
