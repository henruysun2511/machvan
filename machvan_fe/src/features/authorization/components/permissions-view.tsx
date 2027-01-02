'use client';
import { EmptyState, ErrorState, LoadingState, PageHeader, Pagination } from '@/components/common';
import { useAuthorizationFilter } from '../hooks/use-authorization-filter';
import { AuthorizationFilters } from './authorization-filters';
import { usePermissionsQuery } from '../queries/use-permissions-query';
import { PermissionTable } from './permission-table';
export function PermissionsView() {
  const filter = useAuthorizationFilter();
  const { data, isLoading, isFetching, isError, refetch } = usePermissionsQuery(filter.params);

  return (
    <div className="space-y-6">
      <PageHeader title="Danh mục quyền" />
      <AuthorizationFilters
        searchInput={filter.searchInput}
        onSearchChange={filter.setSearchInput}
      />
      <section className="space-y-2">
        {isLoading ? (
          <LoadingState message="Đang tải dữ liệu..." />
        ) : isError ? (
          <ErrorState onRetry={() => void refetch()} message="Không thể tải dữ liệu." />
        ) : !data?.items.length ? (
          <EmptyState
            filtered={Boolean(filter.searchInput)}
            message="Không có kết quả."
            actionLabel={filter.searchInput ? 'Xóa bộ lọc' : undefined}
            onAction={filter.searchInput ? () => filter.setSearchInput('') : undefined}
          />
        ) : (
          <PermissionTable items={data.items} />
        )}
        {data && (
          <Pagination
            page={data.pagination.page}
            totalPages={data.pagination.total_pages}
            total={data.pagination.total}
            hasPrevious={data.pagination.has_previous}
            hasNext={data.pagination.has_next}
            isFetching={isFetching}
            itemLabel="quyền"
            onPageChange={filter.setPage}
          />
        )}
      </section>
    </div>
  );
}
