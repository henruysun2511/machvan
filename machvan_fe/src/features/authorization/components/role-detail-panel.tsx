'use client';
import { useMemo } from 'react';
import { Box, KeyRound, Layers, Pencil, ShieldCheck, Trash2, Users } from 'lucide-react';
import { PERMISSION_MODULE_LABELS } from '../constants/authorization.constant';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Badge, Button, Card, Checkbox, Tooltip } from '@/components/ui';
import { ErrorState, LoadingState } from '@/components/common';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { applyFormApiError } from '@/lib/form-error';
import { useAssignPermissionsMutation } from '../queries/use-roles-query';
import {
  permissionAssignmentSchema,
  type PermissionAssignmentValues,
} from '../schemas/authorization-assignment.schema';
import type { PermissionItem, Role } from '../types/authorization.types';

const MODULE_ICONS: Record<string, typeof Box> = {
  products: Box,
  roles: ShieldCheck,
  permissions: KeyRound,
  users: Users,
};

const EMPTY_PERMISSIONS: string[] = [];

function sameIds(a: readonly string[], b: readonly string[]) {
  if (a.length !== b.length) return false;
  const setB = new Set(b);
  return a.every((id) => setB.has(id));
}

interface RoleDetailPanelProps {
  role: Role;
  catalog: readonly PermissionItem[];
  permissionsLoading: boolean;
  permissionsError: boolean;
  onRetryPermissions: () => void;
  canWrite: boolean;
  canReadPermissions: boolean;
  canAssign: boolean;
  canDelete: boolean;
  onEdit: (role: Role) => void;
  onDelete: (role: Role) => void;
}

export function RoleDetailPanel({
  role,
  catalog,
  permissionsLoading,
  permissionsError,
  onRetryPermissions,
  canWrite,
  canReadPermissions,
  canAssign,
  canDelete,
  onEdit,
  onDelete,
}: RoleDetailPanelProps) {
  const held = useAuthStore((s) => s.user?.permissions ?? EMPTY_PERMISSIONS);
  const assignMutation = useAssignPermissionsMutation(role.id);

  const {
    control,
    setValue,
    reset,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<PermissionAssignmentValues>({
    resolver: zodResolver(permissionAssignmentSchema),
    defaultValues: { permission_ids: role.permission_ids },
  });

  const selectedIds = useWatch({ control, name: 'permission_ids' }) ?? role.permission_ids;
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const groups = useMemo(() => [...new Set(catalog.map((p) => p.module))], [catalog]);

  const isDirty = !sameIds(selectedIds, role.permission_ids);
  const blocked = catalog.some((p) => role.permission_ids.includes(p.id) && !held.includes(p.code));
  const grantableIds = useMemo(
    () =>
      catalog
        .filter((p) => held.includes(p.code) && (!role.is_default || !p.is_privileged))
        .map((p) => p.id),
    [catalog, held, role.is_default],
  );
  const allSelected =
    grantableIds.length > 0 && grantableIds.every((id) => selectedSet.has(id));

  const toggleAll = (checked: boolean) => {
    if (!canAssign || blocked) return;
    if (checked) {
      setValue('permission_ids', [...new Set([...selectedIds, ...grantableIds])], {
        shouldDirty: true,
      });
    } else {
      const grantableSet = new Set(grantableIds);
      setValue(
        'permission_ids',
        selectedIds.filter((id) => !grantableSet.has(id)),
        { shouldDirty: true },
      );
    }
  };

  const toggleModule = (moduleIds: readonly string[], checked: boolean) => {
    if (!canAssign || blocked) return;
    const grantableSet = new Set(grantableIds);
    const allowed = moduleIds.filter((id) => grantableSet.has(id));
    if (checked) {
      setValue('permission_ids', [...new Set([...selectedIds, ...allowed])], {
        shouldDirty: true,
      });
    } else {
      const removeSet = new Set(allowed);
      setValue(
        'permission_ids',
        selectedIds.filter((id) => !removeSet.has(id)),
        { shouldDirty: true },
      );
    }
  };

  const togglePermission = (id: string, checked: boolean) => {
    if (!canAssign || blocked) return;
    setValue(
      'permission_ids',
      checked ? [...selectedIds, id] : selectedIds.filter((item) => item !== id),
      { shouldDirty: true },
    );
  };

  const onSubmit = async (values: PermissionAssignmentValues) => {
    if (!isDirty || !canAssign || blocked) return;
    try {
      await assignMutation.mutateAsync({
        permission_ids: values.permission_ids,
        version: role.version,
      });
    } catch (error) {
      applyFormApiError(error, setError, ['permission_ids']);
    }
  };

  const isPending = assignMutation.isPending;

  return (
    <Card className="p-5">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-extrabold text-ink">{role.name}</h2>
            <Badge tone={role.is_active ? 'success' : 'neutral'}>
              {role.is_active ? 'Hoạt động' : 'Vô hiệu hóa'}
            </Badge>
          </div>
          <p className="text-xs text-muted">
            <span className="font-mono">{role.code}</span>
            {role.description ? ` · ${role.description}` : ''}
          </p>
        </div>

        <div className="flex items-center gap-1">
          {canWrite && (
            <Tooltip content="Chỉnh sửa vai trò" align="right">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Chỉnh sửa vai trò"
                onClick={() => onEdit(role)}
              >
                <Pencil className="size-4" />
              </Button>
            </Tooltip>
          )}
          {canDelete && !role.is_system && !role.is_default && (
            <Tooltip content="Xóa vai trò" align="right">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Xóa vai trò"
                onClick={() => onDelete(role)}
                className="hover:bg-danger-soft hover:text-danger"
              >
                <Trash2 className="size-4" />
              </Button>
            </Tooltip>
          )}
        </div>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {canReadPermissions && (
          <label className="inline-flex items-center gap-2.5 text-sm font-bold text-ink">
            <Checkbox
              checked={allSelected}
              disabled={!canAssign || blocked || grantableIds.length === 0 || isPending}
              onChange={(e) => toggleAll(e.target.checked)}
            />
            <span>
              Chọn tất cả ({selectedIds.length}/{catalog.length})
            </span>
          </label>
        )}

        {!canReadPermissions ? (
          <Alert tone="info" showIcon>
            Tài khoản chưa có quyền xem danh mục quyền (`permissions:read`).
          </Alert>
        ) : permissionsLoading ? (
          <LoadingState variant="inline" message="Đang tải danh mục quyền..." />
        ) : permissionsError ? (
          <ErrorState onRetry={onRetryPermissions} message="Không thể tải danh mục quyền." />
        ) : (
          <div className="space-y-3">
            {blocked && (
              <Alert tone="warning" showIcon>
                Vai trò này có quyền cao hơn quyền hiện tại của bạn nên không thể chỉnh sửa phân
                quyền.
              </Alert>
            )}

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {groups.map((group) => {
                const items = catalog.filter((p) => p.module === group);
                const moduleIds = items.map((p) => p.id);
                const selectedCount = items.filter((p) => selectedSet.has(p.id)).length;
                const grantableSet = new Set(grantableIds);
                const moduleGrantable = moduleIds.filter((id) => grantableSet.has(id));
                const moduleChecked =
                  moduleGrantable.length > 0 && moduleGrantable.every((id) => selectedSet.has(id));
                const ModuleIcon = MODULE_ICONS[group] ?? Layers;

                return (
                  <div key={group} className="flex flex-col">
                    <div className="relative z-10 -mb-px inline-flex self-start rounded-t-xl border border-b-0 border-line bg-white px-4 py-1 text-xs font-extrabold text-primary-dark">
                      {selectedCount}/{items.length}
                    </div>
                    <div className="flex-1 rounded-[0_18px_18px_18px] border border-line bg-white p-4 shadow-2xs">
                      <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="grid size-9 shrink-0 place-items-center rounded-xl bg-folder-pale text-primary-dark"
                          >
                            <ModuleIcon className="size-4" />
                          </span>
                          <span className="text-sm font-extrabold text-ink">
                            {PERMISSION_MODULE_LABELS[group] ?? group}
                          </span>
                        </div>
                        <Checkbox
                          aria-label={`Chọn tất cả quyền ${PERMISSION_MODULE_LABELS[group] ?? group}`}
                          checked={moduleChecked}
                          disabled={
                            !canAssign || blocked || moduleGrantable.length === 0 || isPending
                          }
                          onChange={(e) => toggleModule(moduleIds, e.target.checked)}
                        />
                      </div>

                      <div className="divide-y divide-soft pt-1">
                        {items.map((p) => {
                          const canToggle =
                            canAssign &&
                            !blocked &&
                            held.includes(p.code) &&
                            !(role.is_default && p.is_privileged);

                          return (
                            <label
                              key={p.id}
                              className="flex cursor-pointer items-center justify-between gap-3 py-2.5"
                            >
                              <div className="min-w-0">
                                <span className="block text-sm font-bold text-ink">{p.name}</span>
                                <span className="block font-mono text-xs text-muted">{p.code}</span>
                              </div>
                              <Checkbox
                                checked={selectedSet.has(p.id)}
                                disabled={!canToggle || isPending}
                                onChange={(e) => togglePermission(p.id, e.target.checked)}
                              />
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {(errors.permission_ids?.message || errors.root?.message) && (
          <Alert tone="danger" showIcon>
            {errors.permission_ids?.message ?? errors.root?.message}
          </Alert>
        )}

        {canAssign && (
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
            <Button
              variant="outline"
              disabled={!isDirty || isPending}
              onClick={() => reset({ permission_ids: role.permission_ids })}
            >
              Hủy thay đổi
            </Button>
            <Button type="submit" loading={isPending} disabled={!isDirty || blocked}>
              Lưu phân quyền
            </Button>
          </div>
        )}
      </form>
    </Card>
  );
}
