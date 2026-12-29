'use client';

import { Button, Dialog } from '@/components/ui';
import { formatDateTime, formatVnd } from '@/lib/format';
import { useProductDetailQuery } from '../queries/use-products-query';
import { ProductStatusBadge } from './product-status-badge';

interface ProductDetailDialogProps {
  productId: string | null;
  onClose: () => void;
}

export function ProductDetailDialog({
  productId,
  onClose,
}: ProductDetailDialogProps) {
  const { data, isLoading, isError } = useProductDetailQuery(productId ?? '');

  return (
    <Dialog
      open={Boolean(productId)}
      title="Chi tiết sản phẩm"
      onClose={onClose}
    >
      {isLoading ? (
        <div className="py-8 text-center text-sm text-slate-500">
          Đang tải thông tin sản phẩm...
        </div>
      ) : isError || !data ? (
        <div className="py-8 text-center text-sm text-red-600">
          Không thể tải thông tin sản phẩm.
        </div>
      ) : (
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
            <dt className="text-slate-500">SKU</dt>
            <dd className="font-mono font-medium text-slate-900">{data.sku}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
            <dt className="text-slate-500">Tên sản phẩm</dt>
            <dd className="text-right font-medium text-slate-900">
              {data.name}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
            <dt className="text-slate-500">Danh mục</dt>
            <dd className="text-slate-900">{data.category ?? '—'}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
            <dt className="text-slate-500">Giá (VND)</dt>
            <dd className="font-medium text-slate-900">
              {formatVnd(data.price_vnd)}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
            <dt className="text-slate-500">Tồn kho</dt>
            <dd className="text-slate-900">{data.stock}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-2">
            <dt className="text-slate-500">Trạng thái</dt>
            <dd>
              <ProductStatusBadge status={data.status} />
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
            <dt className="text-slate-500">Nổi bật</dt>
            <dd className="text-slate-900">
              {data.is_featured ? 'Có' : 'Không'}
            </dd>
          </div>
          <div className="border-b border-slate-100 pb-2">
            <dt className="mb-1 text-slate-500">Mô tả</dt>
            <dd className="whitespace-pre-wrap text-slate-700">
              {data.description ?? '—'}
            </dd>
          </div>
          <div className="flex justify-between gap-4 text-xs text-slate-500">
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
