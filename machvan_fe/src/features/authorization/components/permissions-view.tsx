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
      <PageHeader
        title="Danh mục quyền"
        description="Mã quyền của các chức năng đã được triển khai"
      />
      <AuthorizationFilters
        searchInput={filter.searchInput}
        onSearchChange={filter.setSearchInput}
      />
      <section className="overflow-hidden rounded-xl border border-line bg-white">
        {isLoading ? (
          <LoadingState message="Đang tải dữ liệu..." />
        ) : isError ? (
          <ErrorState onRetry={() => void refetch()} message="Không thể tải dữ liệu." />
        ) : !data?.items.length ? (
          <EmptyState filtered={Boolean(filter.searchInput)} message="Không có kết quả." />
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
