'use client';
import type { ReactNode } from 'react';
import type { PermissionCode } from '@/constants/permissions';
import { usePermission } from '../hooks/use-permission';
import { ForbiddenView } from './forbidden-view';
export function Can({ permission, children }: { permission: PermissionCode; children: ReactNode }) {
  return usePermission(permission) ? <>{children}</> : null;
}
export function PermissionGuard({
  permission,
  children,
}: {
  permission: PermissionCode;
  children: ReactNode;
}) {
  return usePermission(permission) ? <>{children}</> : <ForbiddenView />;
}
