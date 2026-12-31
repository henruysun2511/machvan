import { apiClient } from '@/lib/api-client';
import type { ApiSuccessPayload } from '@/types/api.types';
import type { RbacUser, RbacQueryParams, AssignRolesInput } from '../types/rbac.types';
import { listRbac } from './rbac-list.service';
const USERS_BASE_URL = '/users';
export const rbacUserService = {
  list: (params: RbacQueryParams, signal?: AbortSignal) =>
    listRbac<RbacUser>(USERS_BASE_URL, params, signal),
  async assignRoles(id: string, input: AssignRolesInput): Promise<RbacUser> {
    const res = await apiClient.put<ApiSuccessPayload<RbacUser>>(
      `${USERS_BASE_URL}/${id}/roles`,
      input,
    );
    return res.data.data;
  },
};
