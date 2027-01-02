'use client';

import { Permission } from '@/constants/permissions';
import { usePermission } from '@/features/authorization';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { EmptyState, ErrorState, LoadingState, PageHeader, Pagination } from '@/components/common';
import { Button } from '@/components/ui';
import { useProductsFilter } from '../hooks/use-products-filter';
import { useProductsQuery } from '../queries/use-products-query';
import type { Product } from '../types/product.types';
import { ProductDeleteDialog } from './product-delete-dialog';
import { ProductDetailDialog } from './product-detail-dialog';
import { ProductFilters } from './product-filters';
import { ProductFormDialog } from './product-form-dialog';
import { ProductTable } from './product-table';

export function ProductsView() {
  const canWrite = usePermission(Permission.PRODUCT_WRITE);
  const filter = useProductsFilter();
  const { data, isLoading, isFetching, isError, refetch } = useProductsQuery(filter.params);

  const [detailId, setDetailId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setFormOpen(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản lý sản phẩm"
        actions={
          canWrite ? (
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              Thêm sản phẩm
            </Button>
          ) : undefined
        }
      />

      <ProductFilters
        searchInput={filter.searchInput}
        onSearchChange={filter.setSearchInput}
        status={filter.status}
        onStatusChange={filter.setStatus}
        sortBy={filter.sortBy}
        onSortByChange={filter.setSortBy}
      />

      <section className="space-y-2">
        {isLoading ? (
          <LoadingState message="Đang tải danh sách sản phẩm..." />
        ) : isError ? (
          <ErrorState onRetry={() => void refetch()} message="Không thể tải danh sách sản phẩm." />
        ) : !data?.items.length ? (
          <EmptyState
            filtered={Boolean(filter.searchInput || filter.status || filter.inStock !== 'all')}
            message={
              filter.searchInput || filter.status || filter.inStock !== 'all'
                ? 'Không tìm thấy sản phẩm phù hợp với bộ lọc hiện tại.'
                : 'Chưa có sản phẩm nào. Tạo sản phẩm đầu tiên để bắt đầu.'
            }
            actionLabel={
              filter.searchInput || filter.status || filter.inStock !== 'all'
                ? 'Xóa bộ lọc'
                : canWrite
                  ? 'Thêm sản phẩm'
                  : undefined
            }
            onAction={
              filter.searchInput || filter.status || filter.inStock !== 'all'
                ? filter.resetFilters
                : canWrite
                  ? openCreate
                  : undefined
            }
          />
        ) : (
          <ProductTable
            items={data.items}
            canWrite={canWrite}
            onView={setDetailId}
            onEdit={openEdit}
            onDelete={setDeleting}
          />
        )}

        {data && (
          <Pagination
            page={data.pagination.page}
            totalPages={data.pagination.total_pages}
            total={data.pagination.total}
            hasPrevious={data.pagination.has_previous}
            hasNext={data.pagination.has_next}
            isFetching={isFetching}
            itemLabel="sản phẩm"
            onPageChange={filter.setPage}
          />
        )}
      </section>

      <ProductDetailDialog productId={detailId} onClose={() => setDetailId(null)} />
      <ProductFormDialog
        open={canWrite && formOpen}
        product={editing}
        onClose={() => setFormOpen(false)}
      />
      <ProductDeleteDialog product={canWrite ? deleting : null} onClose={() => setDeleting(null)} />
    </div>
  );
}
