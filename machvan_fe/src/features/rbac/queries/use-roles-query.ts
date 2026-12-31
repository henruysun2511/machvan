'use client';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type {
  RbacQueryParams,
  CreateRoleInput,
  UpdateRoleInput,
  AssignPermissionsInput,
} from '../types/rbac.types';
import { roleService } from '../services/role.service';
import { rbacKeys } from './rbac-query.keys';
import { useRbacMutation } from './use-rbac-mutation';
export function useRolesQuery(filters: RbacQueryParams) {
  return useQuery({
    queryKey: rbacKeys.roleList(filters),
    queryFn: ({ signal }) => roleService.list(filters, signal),
    placeholderData: keepPreviousData,
  });
}
export function useAllRolesQuery(enabled = true) {
  return useQuery({
    queryKey: rbacKeys.allRoles(),
    queryFn: ({ signal }) => roleService.listAll(signal),
    enabled,
  });
}
export function useCreateRoleMutation() {
  return useRbacMutation((input: CreateRoleInput) => roleService.create(input), 'Đã tạo vai trò');
}
export function useUpdateRoleMutation(id: string) {
  return useRbacMutation(
    (input: UpdateRoleInput) => roleService.update(id, input),
    'Đã cập nhật vai trò',
  );
}
export function useDeleteRoleMutation() {
  return useRbacMutation(
    ({ id, version }: { id: string; version: number }) => roleService.remove(id, version),
    'Đã xóa vai trò',
  );
}
export function useAssignPermissionsMutation(id: string) {
  return useRbacMutation(
    (input: AssignPermissionsInput) => roleService.assignPermissions(id, input),
    'Đã lưu phân quyền',
  );
}
