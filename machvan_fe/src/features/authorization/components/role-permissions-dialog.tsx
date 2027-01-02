'use client';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Checkbox, Button, Dialog } from '@/components/ui';
import { ErrorState, LoadingState } from '@/components/common';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { applyFormApiError } from '@/lib/form-error';
import { getApiErrorCode } from '@/lib/api-error';
import { useAllPermissionsQuery } from '../queries/use-permissions-query';
import { useAssignPermissionsMutation } from '../queries/use-roles-query';
import {
  permissionAssignmentSchema,
  type PermissionAssignmentValues,
} from '../schemas/authorization-assignment.schema';
import type { Role } from '../types/authorization.types';
interface RolePermissionsDialogProps {
  role: Role;
  onClose: () => void;
}
const EMPTY_PERMISSIONS: string[] = [];
export function RolePermissionsDialog({ role, onClose }: RolePermissionsDialogProps) {
  const query = useAllPermissionsQuery();
  const held = useAuthStore((s) => s.user?.permissions ?? EMPTY_PERMISSIONS);
  const mutation = useAssignPermissionsMutation(role.id);
  const {
    control,
    setValue,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<PermissionAssignmentValues>({
    resolver: zodResolver(permissionAssignmentSchema),
    defaultValues: { permission_ids: role.permission_ids },
  });
  const selected = useWatch({ control, name: 'permission_ids' });
  const catalog = query.data ?? [];
  const groups = [...new Set(catalog.map((p) => p.module))];
  const blocked = catalog.some((p) => role.permission_ids.includes(p.id) && !held.includes(p.code));
  const onSubmit = async (values: PermissionAssignmentValues) => {
    try {
      await mutation.mutateAsync({ ...values, version: role.version });
      onClose();
    } catch (error) {
      applyFormApiError(error, setError, ['permission_ids']);
    }
  };
  return (
    <Dialog
      open
      title={'Phân quyền: ' + role.name}
      onClose={onClose}
      maxWidthClass="max-w-2xl"
      dismissDisabled={mutation.isPending}
    >
      {query.isPending ? (
        <LoadingState variant="inline" />
      ) : query.isError ? (
        <ErrorState onRetry={() => void query.refetch()} message="Không thể tải danh mục quyền" />
      ) : (
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {groups.map((group) => (
            <fieldset key={group} className="rounded-lg border border-line p-3">
              <legend className="px-1 text-sm font-semibold">{group}</legend>
              {catalog
                .filter((p) => p.module === group)
                .map((p) => (
                  <label key={p.id} className="flex items-start gap-3 py-2 text-sm">
                    <Checkbox
                      checked={selected.includes(p.id)}
                      disabled={
                        blocked ||
                        !held.includes(p.code) ||
                        (role.is_default && p.is_privileged) ||
                        mutation.isPending
                      }
                      onChange={(e) =>
                        setValue(
                          'permission_ids',
                          e.target.checked
                            ? [...selected, p.id]
                            : selected.filter((id) => id !== p.id),
                          { shouldValidate: true },
                        )
                      }
                    />
                    <span>
                      {p.name}
                      <span className="block font-mono text-xs text-muted">{p.code}</span>
                    </span>
                  </label>
                ))}
            </fieldset>
          ))}
          {blocked && (
            <p className="text-sm text-danger">Bạn không có đủ quyền để sửa vai trò này.</p>
          )}
          {(errors.permission_ids?.message || errors.root?.message) && (
            <p role="alert" className="text-sm text-danger">
              {errors.permission_ids?.message || errors.root?.message}
            </p>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={onClose} disabled={mutation.isPending}>
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={
                mutation.isPending ||
                blocked ||
                getApiErrorCode(mutation.error) === 'CONCURRENT_MODIFICATION'
              }
            >
              Lưu phân quyền
            </Button>
          </div>
        </form>
      )}
    </Dialog>
  );
}
