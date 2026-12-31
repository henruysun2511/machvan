import { apiClient } from '@/lib/api-client';
import type { ApiSuccessPayload } from '@/types/api.types';
import type {
  AuthorizationUser,
  AuthorizationQueryParams,
  AssignRolesInput,
} from '../types/authorization.types';
import { listAuthorization } from './authorization-list.service';
const USERS_BASE_URL = '/users';
export const authorizationUserService = {
  list: (params: AuthorizationQueryParams, signal?: AbortSignal) =>
    listAuthorization<AuthorizationUser>(USERS_BASE_URL, params, signal),
  async assignRoles(id: string, input: AssignRolesInput): Promise<AuthorizationUser> {
    const res = await apiClient.put<ApiSuccessPayload<AuthorizationUser>>(
      `${USERS_BASE_URL}/${id}/roles`,
      input,
    );
    return res.data.data;
  },
};
