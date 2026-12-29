'use client';

import { ConfirmDialog } from '@/components/common';
import { useDeleteProductMutation } from '../queries/use-products-query';
import type { Product } from '../types/product.types';

interface ProductDeleteDialogProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDeleteDialog({
  product,
  onClose,
}: ProductDeleteDialogProps) {
  const deleteMutation = useDeleteProductMutation();

  const handleConfirm = async () => {
    if (!product) return;
    await deleteMutation.mutateAsync({
      id: product.id,
      rowVersion: product.row_version,
    });
    onClose();
  };

  return (
    <ConfirmDialog
      open={Boolean(product)}
      title="Xóa sản phẩm"
      description={
        product && (
          <>
            Bạn có chắc muốn xóa sản phẩm{' '}
            <span className="font-semibold text-slate-900">
              {product.sku} — {product.name}
            </span>
            ? Thao tác này không thể hoàn tác trên giao diện.
          </>
        )
      }
      confirmLabel="Xóa sản phẩm"
      isPending={deleteMutation.isPending}
      onConfirm={handleConfirm}
      onClose={onClose}
    />
  );
}
