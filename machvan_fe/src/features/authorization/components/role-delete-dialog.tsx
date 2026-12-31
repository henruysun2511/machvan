'use client';
import { toast } from 'sonner';
import { ConfirmDialog } from '@/components/common';
import { extractErrorMessage, getApiErrorCode } from '@/lib/api-error';
import { useDeleteRoleMutation } from '../queries/use-roles-query';
import type { Role } from '../types/authorization.types';
interface RoleDeleteDialogProps {
  role: Role | null;
  onClose: () => void;
}
export function RoleDeleteDialog({ role, onClose }: RoleDeleteDialogProps) {
  const mutation = useDeleteRoleMutation();
  const confirm = async () => {
    if (!role) return;
    try {
      await mutation.mutateAsync({ id: role.id, version: role.version });
      onClose();
    } catch (error) {
      toast.error(extractErrorMessage(error));
      if (getApiErrorCode(error) === 'CONCURRENT_MODIFICATION') onClose();
    }
  };
  return (
    <ConfirmDialog
      open={!!role}
      title="Xóa vai trò"
      description={
        role && (
          <>
            Xóa vai trò <strong>{role.name}</strong>? Chỉ có thể xóa vai trò không còn được sử dụng.
          </>
        )
      }
      confirmLabel="Xóa vai trò"
      isPending={mutation.isPending}
      onConfirm={confirm}
      onClose={onClose}
    />
  );
}
