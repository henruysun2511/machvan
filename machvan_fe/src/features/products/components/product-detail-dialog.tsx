'use client';

import { Button, Dialog } from '@/components/ui';
import { LoadingState, ErrorState } from '@/components/common';
import { formatDateTime, formatVnd } from '@/lib/format';
import { useProductDetailQuery } from '../queries/use-products-query';
import { ProductStatusBadge } from './product-status-badge';

interface ProductDetailDialogProps {
  productId: string | null;
  onClose: () => void;
}

export function ProductDetailDialog({ productId, onClose }: ProductDetailDialogProps) {
  const { data, isLoading, isError, refetch } = useProductDetailQuery(productId ?? '');

  return (
    <Dialog open={Boolean(productId)} title="Chi tiết sản phẩm" onClose={onClose}>
      {isLoading ? (
        <LoadingState variant="inline" message="Đang tải thông tin sản phẩm..." />
      ) : isError || !data ? (
        <ErrorState onRetry={() => void refetch()} message="Không thể tải thông tin sản phẩm." />
      ) : (
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-soft pb-2">
            <dt className="text-muted">SKU</dt>
            <dd className="font-mono font-medium text-ink">{data.sku}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-soft pb-2">
            <dt className="text-muted">Tên sản phẩm</dt>
            <dd className="text-right font-medium text-ink">{data.name}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-soft pb-2">
            <dt className="text-muted">Danh mục</dt>
            <dd className="text-ink">{data.category ?? '—'}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-soft pb-2">
            <dt className="text-muted">Giá (VND)</dt>
            <dd className="font-medium text-ink">{formatVnd(data.price_vnd)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-soft pb-2">
            <dt className="text-muted">Tồn kho</dt>
            <dd className="text-ink">{data.stock}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-soft pb-2">
            <dt className="text-muted">Trạng thái</dt>
            <dd>
              <ProductStatusBadge status={data.status} />
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-soft pb-2">
            <dt className="text-muted">Nổi bật</dt>
            <dd className="text-ink">{data.is_featured ? 'Có' : 'Không'}</dd>
          </div>
          <div className="border-b border-soft pb-2">
            <dt className="mb-1 text-muted">Mô tả</dt>
            <dd className="whitespace-pre-wrap text-ink">{data.description ?? '—'}</dd>
          </div>
          <div className="flex justify-between gap-4 text-xs text-muted">
            <dt>Phiên bản: v{data.row_version}</dt>
            <dd>Cập nhật: {formatDateTime(data.updated_at)}</dd>
          </div>
        </dl>
      )}

      <div className="mt-6 flex justify-end">
        <Button variant="secondary" onClick={onClose}>
          Đóng
        </Button>
      </div>
    </Dialog>
  );
}
