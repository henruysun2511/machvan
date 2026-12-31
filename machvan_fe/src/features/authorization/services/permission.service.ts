import type { PermissionItem, AuthorizationQueryParams } from '../types/authorization.types';
import { listAuthorization, listAllAuthorization } from './authorization-list.service';
const PERMISSIONS_BASE_URL = '/permissions';
export const permissionService = {
  list: (params: AuthorizationQueryParams, signal?: AbortSignal) =>
    listAuthorization<PermissionItem>(PERMISSIONS_BASE_URL, params, signal),
  listAll: (signal?: AbortSignal) =>
    listAllAuthorization<PermissionItem>(PERMISSIONS_BASE_URL, signal),
};
