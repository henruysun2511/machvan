'use client';
import { EmptyState, ErrorState, LoadingState, PageHeader, Pagination } from '@/components/common';
import { useAuthorizationFilter } from '../hooks/use-authorization-filter';
import { AuthorizationFilters } from './authorization-filters';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui';
import { Permission } from '@/constants/permissions';
import { usePermission } from '../hooks/use-permission';
import type { Role } from '../types/authorization.types';
import { useRolesQuery } from '../queries/use-roles-query';
import { RoleTable } from './role-table';
import { RoleFormDialog } from './role-form-dialog';
import { RoleDeleteDialog } from './role-delete-dialog';
import { RolePermissionsDialog } from './role-permissions-dialog';
export function RolesView() {
  const filter = useAuthorizationFilter();
  const { data, isLoading, isFetching, isError, refetch } = useRolesQuery(filter.params);
  const canWrite = usePermission(Permission.ROLE_WRITE);
  const canDelete = usePermission(Permission.ROLE_DELETE);
  const canAssign = usePermission(Permission.ROLE_ASSIGN_PERMISSIONS, Permission.PERMISSION_READ);
  const [edit, setEdit] = useState<Role | null | undefined>(undefined);
  const [matrix, setMatrix] = useState<Role | null>(null);
  const [deleting, setDeleting] = useState<Role | null>(null);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản lý vai trò"
        description="Quản lý vai trò và tập quyền từ cơ sở dữ liệu"
        actions={
          canWrite ? (
            <Button onClick={() => setEdit(null)}>
              <Plus className="h-4 w-4" />
              Tạo vai trò
            </Button>
          ) : undefined
        }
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
          <RoleTable
            items={data.items}
            canWrite={canWrite}
            canAssign={canAssign}
            canDelete={canDelete}
            onEdit={setEdit}
            onAssign={setMatrix}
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
            itemLabel="vai trò"
            onPageChange={filter.setPage}
          />
        )}
      </section>
      {canWrite && edit !== undefined && (
        <RoleFormDialog role={edit} onClose={() => setEdit(undefined)} />
      )}
      {canAssign && matrix && (
        <RolePermissionsDialog role={matrix} onClose={() => setMatrix(null)} />
      )}
      <RoleDeleteDialog role={canDelete ? deleting : null} onClose={() => setDeleting(null)} />
    </div>
  );
}
