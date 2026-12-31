import { apiClient } from '@/lib/api-client';
import type { ApiSuccessPayload, PaginatedResponse } from '@/types/api.types';
import type { Role, PermissionItem, RbacUser } from '../types/rbac.types';

async function list<T>(path: string, page: number, search: string, page_size = 20) {
  const { data } = await apiClient.get<ApiSuccessPayload<PaginatedResponse<T>>>(path, {
    params: { page, page_size, search },
  });
  return data.data;
}
async function all<T>(path: string) {
  const items: T[] = [];
  for (let page = 1; ; page++) {
    const data = await list<T>(path, page, '', 100);
    items.push(...data.items);
    if (!data.pagination.has_next) return items;
  }
}
export const rbacService = {
  roles: (page: number, search: string) => list<Role>('/roles', page, search),
  permissions: (page: number, search: string) => list<PermissionItem>('/permissions', page, search),
  users: (page: number, search: string) => list<RbacUser>('/users', page, search),
  allRoles: () => all<Role>('/roles'),
  allPermissions: () => all<PermissionItem>('/permissions'),
  createRole: (body: { code: string; name: string; description: string }) =>
    apiClient.post('/roles', body),
  updateRole: (role: Role, body: { name: string; description: string; is_active: boolean }) =>
    apiClient.patch('/roles/' + role.id, { ...body, version: role.version }),
  removeRole: (role: Role) =>
    apiClient.delete('/roles/' + role.id, { data: { version: role.version } }),
  assignPermissions: (role: Role, permission_ids: string[]) =>
    apiClient.put('/roles/' + role.id + '/permissions', { permission_ids, version: role.version }),
  assignRoles: (user: RbacUser, role_ids: string[]) =>
    apiClient.put('/users/' + user.id + '/roles', {
      role_ids,
      version: user.authorization_version,
    }),
};
