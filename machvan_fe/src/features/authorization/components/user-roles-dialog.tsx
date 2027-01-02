'use client';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Checkbox, Button, Dialog } from '@/components/ui';
import { ErrorState, LoadingState } from '@/components/common';
import { applyFormApiError } from '@/lib/form-error';
import { getApiErrorCode } from '@/lib/api-error';
import { useAllRolesQuery } from '../queries/use-roles-query';
import { useAssignRolesMutation } from '../queries/use-authorization-users-query';
import {
  roleAssignmentSchema,
  type RoleAssignmentValues,
} from '../schemas/authorization-assignment.schema';
import type { AuthorizationUser } from '../types/authorization.types';
interface UserRolesDialogProps {
  user: AuthorizationUser;
  onClose: () => void;
}
export function UserRolesDialog({ user, onClose }: UserRolesDialogProps) {
  const query = useAllRolesQuery();
  const mutation = useAssignRolesMutation(user.id);
  const {
    control,
    setValue,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RoleAssignmentValues>({
    resolver: zodResolver(roleAssignmentSchema),
    defaultValues: { role_ids: user.role_ids },
  });
  const selected = useWatch({ control, name: 'role_ids' });
  const onSubmit = async (values: RoleAssignmentValues) => {
    try {
      await mutation.mutateAsync({ ...values, version: user.authorization_version });
      onClose();
    } catch (error) {
      applyFormApiError(error, setError, ['role_ids']);
    }
  };
  return (
    <Dialog
      open
      title={'Gán vai trò: ' + user.email}
      onClose={onClose}
      dismissDisabled={mutation.isPending}
    >
      {query.isPending ? (
        <LoadingState variant="inline" />
      ) : query.isError ? (
        <ErrorState onRetry={() => void query.refetch()} message="Không thể tải vai trò" />
      ) : (
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          {query.data.map((r) => (
            <label className="flex gap-2 text-sm" key={r.id}>
              <Checkbox
                checked={selected.includes(r.id)}
                disabled={mutation.isPending || (!r.is_active && !user.role_ids.includes(r.id))}
                onChange={(e) =>
                  setValue(
                    'role_ids',
                    e.target.checked ? [...selected, r.id] : selected.filter((id) => id !== r.id),
                    { shouldValidate: true },
                  )
                }
              />
              {r.name} ({r.code}){!r.is_active ? ' — Vô hiệu hóa' : ''}
            </label>
          ))}
          {(errors.role_ids?.message || errors.root?.message) && (
            <p role="alert" className="text-sm text-danger">
              {errors.role_ids?.message || errors.root?.message}
            </p>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={onClose} disabled={mutation.isPending}>
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={
                mutation.isPending || getApiErrorCode(mutation.error) === 'CONCURRENT_MODIFICATION'
              }
            >
              Lưu vai trò
            </Button>
          </div>
        </form>
      )}
    </Dialog>
  );
}
