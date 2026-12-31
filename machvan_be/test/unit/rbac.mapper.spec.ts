import { RbacMapper } from '@/modules/rbac/mapper/rbac.mapper';
import type { RoleRecord, RbacUserRecord } from '@/modules/rbac/types/rbac-record.types';

describe('RbacMapper', () => {
  const mapper = new RbacMapper();
  it('returns only the public role fields in the nested pagination contract', () => {
    const role = {
      id: 'role-id',
      code: 'reader',
      name: 'Reader',
      description: '',
      is_active: true,
      is_default: false,
      is_system: false,
      version: 1,
      permission_ids: ['p-id'],
      internal: 'not public',
    } as RoleRecord & { internal: string };
    const result = mapper.toRoles({ items: [role], total: 1, page: 1, pageSize: 20 });
    expect(result.items[0]).not.toHaveProperty('internal');
    expect(result.items[0].permission_ids).toEqual(['p-id']);
    expect(result.pagination).toMatchObject({ total: 1, page: 1, page_size: 20 });
  });
  it('does not expose private user fields', () => {
    const user = {
      id: 'user-id',
      email: 'user@example.test',
      is_active: true,
      authorization_version: 1,
      role_ids: [],
      password_hash: 'secret',
    } as RbacUserRecord & { password_hash: string };
    expect(mapper.toUser(user)).toEqual({
      id: 'user-id',
      email: 'user@example.test',
      is_active: true,
      authorization_version: 1,
      role_ids: [],
    });
  });
});
