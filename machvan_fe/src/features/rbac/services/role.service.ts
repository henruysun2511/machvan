import { apiClient } from '@/lib/api-client';
import type { ApiSuccessPayload } from '@/types/api.types';
import type {
  Role,
  RbacQueryParams,
  CreateRoleInput,
  UpdateRoleInput,
  AssignPermissionsInput,
} from '../types/rbac.types';
import { listRbac, listAllRbac } from './rbac-list.service';

const ROLES_BASE_URL = '/roles';
export const roleService = {
  list: (params: RbacQueryParams, signal?: AbortSignal) =>
    listRbac<Role>(ROLES_BASE_URL, params, signal),
  listAll: (signal?: AbortSignal) => listAllRbac<Role>(ROLES_BASE_URL, signal),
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
