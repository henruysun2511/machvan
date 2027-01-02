'use client';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { EmptyState, ErrorState, LoadingState, PageHeader } from '@/components/common';
import { Button } from '@/components/ui';
import { Permission } from '@/constants/permissions';
import { usePermission } from '../hooks/use-permission';
import { useAllPermissionsQuery } from '../queries/use-permissions-query';
import { useAllRolesQuery } from '../queries/use-roles-query';
import type { Role } from '../types/authorization.types';
import { RoleDeleteDialog } from './role-delete-dialog';
import { RoleDetailPanel } from './role-detail-panel';
import { RoleFormDialog } from './role-form-dialog';
import { RoleListPanel } from './role-list-panel';

export function RolesView() {
  const canWrite = usePermission(Permission.ROLE_WRITE);
  const canDelete = usePermission(Permission.ROLE_DELETE);
  const canReadPermissions = usePermission(Permission.PERMISSION_READ);
  const canAssign = usePermission(Permission.ROLE_ASSIGN_PERMISSIONS, Permission.PERMISSION_READ);

  const rolesQuery = useAllRolesQuery();
  const permissionsQuery = useAllPermissionsQuery(canReadPermissions);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [formRole, setFormRole] = useState<Role | null | undefined>(undefined);
  const [deleting, setDeleting] = useState<Role | null>(null);

  const roles = rolesQuery.data ?? [];
  const selectedRole = roles.find((r) => r.id === selectedId) ?? roles[0] ?? null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản lý vai trò"
        actions={
          canWrite ? (
            <Button onClick={() => setFormRole(null)}>
              <Plus className="size-4" aria-hidden="true" />
              Thêm vai trò
            </Button>
          ) : undefined
        }
      />

      {rolesQuery.isLoading ? (
        <LoadingState message="Đang tải danh sách vai trò..." />
      ) : rolesQuery.isError ? (
        <ErrorState
          onRetry={() => void rolesQuery.refetch()}
          message="Không thể tải danh sách vai trò."
        />
      ) : !selectedRole ? (
        <EmptyState
          message="Chưa có vai trò nào trong hệ thống."
          actionLabel={canWrite ? 'Thêm vai trò' : undefined}
          onAction={canWrite ? () => setFormRole(null) : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)]">
          <RoleListPanel
            roles={roles}
            selectedId={selectedRole.id}
            totalPermissions={permissionsQuery.data?.length}
            search={search}
            onSearchChange={setSearch}
            onSelect={setSelectedId}
          />
          <RoleDetailPanel
            key={`${selectedRole.id}:${selectedRole.version}`}
            role={selectedRole}
            catalog={permissionsQuery.data ?? []}
            permissionsLoading={permissionsQuery.isPending}
            permissionsError={permissionsQuery.isError}
            onRetryPermissions={() => void permissionsQuery.refetch()}
            canWrite={canWrite}
            canReadPermissions={canReadPermissions}
            canAssign={canAssign}
            canDelete={canDelete}
            onEdit={setFormRole}
            onDelete={setDeleting}
          />
        </div>
      )}

      {canWrite && formRole !== undefined && (
        <RoleFormDialog role={formRole} onClose={() => setFormRole(undefined)} />
      )}
      <RoleDeleteDialog role={canDelete ? deleting : null} onClose={() => setDeleting(null)} />
    </div>
  );
}
