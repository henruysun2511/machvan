'use client';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type {
  AuthorizationQueryParams,
  CreateRoleInput,
  UpdateRoleInput,
  AssignPermissionsInput,
} from '../types/authorization.types';
import { roleService } from '../services/role.service';
import { authorizationKeys } from './authorization-query.keys';
import { useAuthorizationMutation } from './use-authorization-mutation';
export function useRolesQuery(filters: AuthorizationQueryParams) {
  return useQuery({
    queryKey: authorizationKeys.roleList(filters),
    queryFn: ({ signal }) => roleService.list(filters, signal),
    placeholderData: keepPreviousData,
  });
}
export function useAllRolesQuery(enabled = true) {
  return useQuery({
    queryKey: authorizationKeys.allRoles(),
    queryFn: ({ signal }) => roleService.listAll(signal),
    enabled,
  });
}
export function useCreateRoleMutation() {
  return useAuthorizationMutation(
    (input: CreateRoleInput) => roleService.create(input),
    'Đã tạo vai trò',
  );
}
export function useUpdateRoleMutation(id: string) {
  return useAuthorizationMutation(
    (input: UpdateRoleInput) => roleService.update(id, input),
    'Đã cập nhật vai trò',
  );
}
export function useDeleteRoleMutation() {
  return useAuthorizationMutation(
    ({ id, version }: { id: string; version: number }) => roleService.remove(id, version),
    'Đã xóa vai trò',
  );
}
export function useAssignPermissionsMutation(id: string) {
  return useAuthorizationMutation(
    (input: AssignPermissionsInput) => roleService.assignPermissions(id, input),
    'Đã lưu phân quyền',
  );
}
