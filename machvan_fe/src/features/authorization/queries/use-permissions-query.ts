'use client';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { AuthorizationQueryParams } from '../types/authorization.types';
import { permissionService } from '../services/permission.service';
import { authorizationKeys } from './authorization-query.keys';

export function usePermissionsQuery(filters: AuthorizationQueryParams) {
  return useQuery({
    queryKey: authorizationKeys.permissionList(filters),
    queryFn: ({ signal }) => permissionService.list(filters, signal),
    placeholderData: keepPreviousData,
  });
}

export function useAllPermissionsQuery(enabled = true) {
  return useQuery({
    queryKey: authorizationKeys.allPermissions(),
    queryFn: ({ signal }) => permissionService.listAll(signal),
    enabled,
  });
}
