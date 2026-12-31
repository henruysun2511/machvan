import { useAuthStore } from '@/features/auth/store/use-auth-store';
import type { AuthorizationQueryParams } from '../types/authorization.types';
export const authorizationKeys = {
  all: () => ['authorization', useAuthStore.getState().revision] as const,
  roles: () => [...authorizationKeys.all(), 'roles'] as const,
  roleList: (filters: AuthorizationQueryParams) =>
    [...authorizationKeys.roles(), 'list', filters] as const,
  allRoles: () => [...authorizationKeys.roles(), 'catalog'] as const,
  permissions: () => [...authorizationKeys.all(), 'permissions'] as const,
  permissionList: (filters: AuthorizationQueryParams) =>
    [...authorizationKeys.permissions(), 'list', filters] as const,
  allPermissions: () => [...authorizationKeys.permissions(), 'catalog'] as const,
  users: () => [...authorizationKeys.all(), 'users'] as const,
  userList: (filters: AuthorizationQueryParams) =>
    [...authorizationKeys.users(), 'list', filters] as const,
};
