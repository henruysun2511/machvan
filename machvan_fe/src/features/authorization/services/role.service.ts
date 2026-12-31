import { apiClient } from '@/lib/api-client';
import type { ApiSuccessPayload } from '@/types/api.types';
import type {
  Role,
  AuthorizationQueryParams,
  CreateRoleInput,
  UpdateRoleInput,
  AssignPermissionsInput,
} from '../types/authorization.types';
import { listAuthorization, listAllAuthorization } from './authorization-list.service';

const ROLES_BASE_URL = '/roles';
export const roleService = {
  list: (params: AuthorizationQueryParams, signal?: AbortSignal) =>
    listAuthorization<Role>(ROLES_BASE_URL, params, signal),
  listAll: (signal?: AbortSignal) => listAllAuthorization<Role>(ROLES_BASE_URL, signal),
  async create(input: CreateRoleInput): Promise<Role> {
    const res = await apiClient.post<ApiSuccessPayload<Role>>(ROLES_BASE_URL, input);
    return res.data.data;
  },
  async update(id: string, input: UpdateRoleInput): Promise<Role> {
    const res = await apiClient.patch<ApiSuccessPayload<Role>>(`${ROLES_BASE_URL}/${id}`, input);
    return res.data.data;
  },
  async remove(id: string, version: number): Promise<void> {
    await apiClient.delete(`${ROLES_BASE_URL}/${id}`, { data: { version } });
  },
  async assignPermissions(id: string, input: AssignPermissionsInput): Promise<Role> {
    const res = await apiClient.put<ApiSuccessPayload<Role>>(
      `${ROLES_BASE_URL}/${id}/permissions`,
      input,
    );
    return res.data.data;
  },
};
