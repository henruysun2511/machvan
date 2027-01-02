'use client';
import { EmptyState, ErrorState, LoadingState, PageHeader, Pagination } from '@/components/common';
import { useAuthorizationFilter } from '../hooks/use-authorization-filter';
import { AuthorizationFilters } from './authorization-filters';
import { useState } from 'react';
import { Permission } from '@/constants/permissions';
import { usePermission } from '../hooks/use-permission';
import type { AuthorizationUser } from '../types/authorization.types';
import { useAllRolesQuery } from '../queries/use-roles-query';
import { useAuthorizationUsersQuery } from '../queries/use-authorization-users-query';
import { AuthorizationUserTable } from './authorization-user-table';
import { UserRolesDialog } from './user-roles-dialog';
export function UsersView() {
  const filter = useAuthorizationFilter();
  const { data, isLoading, isFetching, isError, refetch } = useAuthorizationUsersQuery(
    filter.params,
  );
  const readRoles = usePermission(Permission.ROLE_READ);
  const canAssign = usePermission(Permission.USER_ASSIGN_ROLES, Permission.ROLE_READ);
  const roles = useAllRolesQuery(readRoles);
  const [selected, setSelected] = useState<AuthorizationUser | null>(null);
  return (
    <div className="space-y-6">
      <PageHeader title="Quản lý tài khoản" />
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
          <AuthorizationUserTable
            items={data.items}
            roles={readRoles ? roles.data : undefined}
            canAssign={canAssign}
            onAssign={setSelected}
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
            itemLabel="tài khoản"
            onPageChange={filter.setPage}
          />
        )}
      </section>
      {canAssign && selected && (
        <UserRolesDialog user={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
