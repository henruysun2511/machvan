'use client';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import type { PermissionCode } from '@/constants/permissions';
export function usePermission(...permissions: PermissionCode[]) {
  return useAuthStore(
    (s) =>
      s.status === 'authenticated' &&
      permissions.every((code) => s.user?.permissions?.includes(code) === true),
  );
}
