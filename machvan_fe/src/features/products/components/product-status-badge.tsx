import { Badge, type BadgeTone } from '@/components/ui';
import type { ProductStatus } from '../types/product.types';
const STATUS_CONFIG: Record<ProductStatus, { label: string; tone: BadgeTone }> = {
  draft: { label: 'Nháp', tone: 'neutral' },
  active: { label: 'Đang bán', tone: 'success' },
  archived: { label: 'Lưu trữ', tone: 'warning' },
};
export function ProductStatusBadge({ status }: { status: ProductStatus }) {
  const cfg = STATUS_CONFIG[status];
  return <Badge tone={cfg.tone}>{cfg.label}</Badge>;
}
