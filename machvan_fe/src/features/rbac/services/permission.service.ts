import type { PermissionItem, RbacQueryParams } from '../types/rbac.types';
import { listRbac, listAllRbac } from './rbac-list.service';
const PERMISSIONS_BASE_URL = '/permissions';
export const permissionService = {
  list: (params: RbacQueryParams, signal?: AbortSignal) =>
    listRbac<PermissionItem>(PERMISSIONS_BASE_URL, params, signal),
  listAll: (signal?: AbortSignal) => listAllRbac<PermissionItem>(PERMISSIONS_BASE_URL, signal),
};
