import { useAuthStore } from '@/features/auth/store/use-auth-store';
import type { RbacQueryParams } from '../types/rbac.types';
export const rbacKeys = {
  all: () => ['rbac', useAuthStore.getState().revision] as const,
  roles: () => [...rbacKeys.all(), 'roles'] as const,
  roleList: (filters: RbacQueryParams) => [...rbacKeys.roles(), 'list', filters] as const,
  allRoles: () => [...rbacKeys.roles(), 'catalog'] as const,
  permissions: () => [...rbacKeys.all(), 'permissions'] as const,
  permissionList: (filters: RbacQueryParams) =>
    [...rbacKeys.permissions(), 'list', filters] as const,
  allPermissions: () => [...rbacKeys.permissions(), 'catalog'] as const,
  users: () => [...rbacKeys.all(), 'users'] as const,
  userList: (filters: RbacQueryParams) => [...rbacKeys.users(), 'list', filters] as const,
};
