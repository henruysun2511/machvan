'use client';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { RbacQueryParams, AssignRolesInput } from '../types/rbac.types';
import { rbacUserService } from '../services/rbac-user.service';
import { rbacKeys } from './rbac-query.keys';
import { useRbacMutation } from './use-rbac-mutation';
export function useRbacUsersQuery(filters: RbacQueryParams) {
  return useQuery({
    queryKey: rbacKeys.userList(filters),
    queryFn: ({ signal }) => rbacUserService.list(filters, signal),
    placeholderData: keepPreviousData,
  });
}
export function useAssignRolesMutation(id: string) {
  return useRbacMutation(
    (input: AssignRolesInput) => rbacUserService.assignRoles(id, input),
    'Đã gán vai trò',
  );
}
