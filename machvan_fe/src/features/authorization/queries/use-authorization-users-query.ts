'use client';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { AuthorizationQueryParams, AssignRolesInput } from '../types/authorization.types';
import { authorizationUserService } from '../services/authorization-user.service';
import { authorizationKeys } from './authorization-query.keys';
import { useAuthorizationMutation } from './use-authorization-mutation';
export function useAuthorizationUsersQuery(filters: AuthorizationQueryParams) {
  return useQuery({
    queryKey: authorizationKeys.userList(filters),
    queryFn: ({ signal }) => authorizationUserService.list(filters, signal),
    placeholderData: keepPreviousData,
  });
}
export function useAssignRolesMutation(id: string) {
  return useAuthorizationMutation(
    (input: AssignRolesInput) => authorizationUserService.assignRoles(id, input),
    'Đã gán vai trò',
  );
}
