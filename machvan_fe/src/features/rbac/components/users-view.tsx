'use client';
import { EmptyState, ErrorState, LoadingState, PageHeader, Pagination } from '@/components/common';
import { useRbacFilter } from '../hooks/use-rbac-filter';
import { RbacFilters } from './rbac-filters';
import { useState } from 'react';
import { Permission } from '@/constants/permissions';
import { usePermission } from '@/features/auth/hooks/use-permission';
import type { RbacUser } from '../types/rbac.types';
import { useAllRolesQuery } from '../queries/use-roles-query';
import { useRbacUsersQuery } from '../queries/use-rbac-users-query';
import { RbacUserTable } from './rbac-user-table';
import { UserRolesDialog } from './user-roles-dialog';
export function UsersView() {
  const filter = useRbacFilter();
  const { data, isLoading, isFetching, isError } = useRbacUsersQuery(filter.params);
  const readRoles = usePermission(Permission.ROLE_READ);
  const canAssign = usePermission(Permission.USER_ASSIGN_ROLES, Permission.ROLE_READ);
  const roles = useAllRolesQuery(readRoles);
  const [selected, setSelected] = useState<RbacUser | null>(null);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản lý tài khoản"
        description="Gán một hoặc nhiều vai trò cho tài khoản hiện có"
      />
      <RbacFilters searchInput={filter.searchInput} onSearchChange={filter.setSearchInput} />
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {isLoading ? (
          <LoadingState message="Đang tải dữ liệu..." />
        ) : isError ? (
          <ErrorState message="Không thể tải dữ liệu." />
        ) : !data?.items.length ? (
          <EmptyState message="Không có kết quả." />
        ) : (
          <RbacUserTable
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
