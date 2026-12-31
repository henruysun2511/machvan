'use client';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { RbacQueryParams } from '../types/rbac.types';
import { permissionService } from '../services/permission.service';
import { rbacKeys } from './rbac-query.keys';
export function usePermissionsQuery(filters: RbacQueryParams) {
  return useQuery({
    queryKey: rbacKeys.permissionList(filters),
    queryFn: ({ signal }) => permissionService.list(filters, signal),
    placeholderData: keepPreviousData,
  });
}
export function useAllPermissionsQuery() {
  return useQuery({
    queryKey: rbacKeys.allPermissions(),
    queryFn: ({ signal }) => permissionService.listAll(signal),
  });
}
