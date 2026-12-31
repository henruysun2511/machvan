import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiClient } from '@/lib/api-client';
import { authorizationProfileService } from '@/features/authorization/services/authorization-profile.service';
import { roleService } from '@/features/authorization/services/role.service';
import { permissionService } from '@/features/authorization/services/permission.service';
import { authorizationUserService } from '@/features/authorization/services/authorization-user.service';

describe('Authorization services', () => {
  afterEach(() => vi.restoreAllMocks());
  const pagination = {
    page: 1,
    page_size: 20,
    total: 0,
    total_pages: 0,
    has_next: false,
    has_previous: false,
  };
  it('unwraps the permission profile and forwards the abort signal', async () => {
    const profile = { id: 'user-id', permissions: ['products:read'] };
    const get = vi.spyOn(apiClient, 'get').mockResolvedValueOnce({ data: { data: profile } });
    const signal = new AbortController().signal;
    expect(await authorizationProfileService.me(signal)).toEqual(profile);
    expect(get).toHaveBeenCalledWith('/auth/me', { signal });
  });

  it('passes filters and abort signal through to the role list', async () => {
    const spy = vi
      .spyOn(apiClient, 'get')
      .mockResolvedValueOnce({ data: { data: { items: [], pagination } } });
    const signal = new AbortController().signal;
    const params = { page: 1, page_size: 20, search: 'editor' };
    expect(await roleService.list(params, signal)).toEqual({ items: [], pagination });
    expect(spy).toHaveBeenCalledWith('/roles', { params, signal });
  });
  it('unwraps the response DTO for role writes and assignments', async () => {
    const role = { id: 'role-id', version: 2 };
    const post = vi.spyOn(apiClient, 'post').mockResolvedValueOnce({ data: { data: role } });
    const put = vi
      .spyOn(apiClient, 'put')
      .mockResolvedValueOnce({ data: { data: role } })
      .mockResolvedValueOnce({ data: { data: { id: 'user-id', role_ids: ['role-id'] } } });
    const input = { code: 'custom', name: 'Custom', description: '' };
    expect(await roleService.create(input)).toEqual(role);
    expect(post).toHaveBeenCalledWith('/roles', input);
    expect(
      await roleService.assignPermissions('role-id', { version: 1, permission_ids: [] }),
    ).toEqual(role);
    expect(put).toHaveBeenCalledWith('/roles/role-id/permissions', {
      version: 1,
      permission_ids: [],
    });
    expect(
      await authorizationUserService.assignRoles('user-id', { version: 1, role_ids: ['role-id'] }),
    ).toEqual({ id: 'user-id', role_ids: ['role-id'] });
  });
  it('loads catalog pages with the same abort signal', async () => {
    const signal = new AbortController().signal;
    const get = vi
      .spyOn(apiClient, 'get')
      .mockResolvedValueOnce({
        data: { data: { items: [{ id: 'a' }], pagination: { ...pagination, has_next: true } } },
      })
      .mockResolvedValueOnce({
        data: { data: { items: [{ id: 'b' }], pagination: { ...pagination, page: 2 } } },
      });
    expect(await permissionService.listAll(signal)).toEqual([{ id: 'a' }, { id: 'b' }]);
    expect(get).toHaveBeenNthCalledWith(1, '/permissions', {
      params: { page: 1, page_size: 100 },
      signal,
    });
    expect(get).toHaveBeenNthCalledWith(2, '/permissions', {
      params: { page: 2, page_size: 100 },
      signal,
    });
  });
});
