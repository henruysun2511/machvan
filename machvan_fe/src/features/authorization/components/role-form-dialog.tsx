'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Dialog, FormField, Input, Textarea } from '@/components/ui';
import { applyFormApiError } from '@/lib/form-error';
import { getApiErrorCode } from '@/lib/api-error';
import { roleFormSchema, type RoleFormValues } from '../schemas/role.schema';
import { useCreateRoleMutation, useUpdateRoleMutation } from '../queries/use-roles-query';
import type { Role } from '../types/authorization.types';

interface RoleFormDialogProps {
  role: Role | null;
  onClose: () => void;
}
export function RoleFormDialog({ role, onClose }: RoleFormDialogProps) {
  const createMutation = useCreateRoleMutation();
  const updateMutation = useUpdateRoleMutation(role?.id ?? '');
  const isPending = createMutation.isPending || updateMutation.isPending;
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RoleFormValues>({
    resolver: zodResolver(roleFormSchema),
    defaultValues: {
      code: role?.code ?? '',
      name: role?.name ?? '',
      description: role?.description ?? '',
      is_active: role?.is_active ?? true,
    },
  });
  const onSubmit = async (values: RoleFormValues) => {
    try {
      if (role)
        await updateMutation.mutateAsync({
          name: values.name,
          description: values.description,
          is_active: role.is_system || role.is_default ? role.is_active : values.is_active,
          version: role.version,
        });
      else
        await createMutation.mutateAsync({
          code: values.code,
          name: values.name,
          description: values.description,
        });
      onClose();
    } catch (error) {
      applyFormApiError(error, setError, ['code', 'name', 'description', 'is_active']);
      if (getApiErrorCode(error) === 'CONCURRENT_MODIFICATION')
        setError('root', {
          message: 'Dữ liệu đã thay đổi. Hãy đóng biểu mẫu và mở lại bản mới nhất trước khi lưu.',
        });
      if (getApiErrorCode(error) === 'DUPLICATE_RESOURCE')
        setError('code', { message: 'Mã vai trò đã tồn tại' });
    }
  };
  return (
    <Dialog
      open
      title={role ? 'Sửa vai trò' : 'Tạo vai trò'}
      onClose={onClose}
      dismissDisabled={isPending}
    >
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <FormField label="Mã vai trò" required error={errors.code?.message}>
          <Input {...register('code')} readOnly={!!role} />
        </FormField>
        <FormField label="Tên vai trò" required error={errors.name?.message}>
          <Input {...register('name')} />
        </FormField>
        <FormField label="Mô tả" error={errors.description?.message}>
          <Textarea rows={3} {...register('description')} />
        </FormField>
        {role && (
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              {...register('is_active')}
              disabled={role.is_system || role.is_default}
            />
            Hoạt động
          </label>
        )}
        {errors.root?.message && (
          <p role="alert" className="text-sm text-red-600">
            {errors.root.message}
          </p>
        )}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose} disabled={isPending}>
            Hủy
          </Button>
          <Button
            type="submit"
            disabled={
              isPending || getApiErrorCode(updateMutation.error) === 'CONCURRENT_MODIFICATION'
            }
          >
            {isPending ? 'Đang lưu...' : 'Lưu vai trò'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
