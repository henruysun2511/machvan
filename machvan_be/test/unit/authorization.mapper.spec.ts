import { AuthorizationMapper } from '@/modules/authorization/mapper/authorization.mapper';
import type {
  RoleRecord,
  RbacUserRecord,
} from '@/modules/authorization/types/authorization-record.types';

describe('AuthorizationMapper', () => {
  const mapper = new AuthorizationMapper();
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
  it('maps a live authorization profile without leaking repository fields', () => {
    const row = {
      id: 'user-id',
      email: 'u@example.test',
      authorization_version: 2,
      roles: [{ id: 'r', code: 'reader', name: 'Reader', internal: 'secret' }],
      permissions: ['products:read'],
      internal: 'secret',
    };
    expect(mapper.toProfile(row)).toEqual({
      id: 'user-id',
      email: 'u@example.test',
      authorization_version: 2,
      roles: [{ id: 'r', code: 'reader', name: 'Reader' }],
      permissions: ['products:read'],
      role: 'reader',
    });
    expect(mapper.toProfile({ ...row, roles: [] }).role).toBeNull();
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
