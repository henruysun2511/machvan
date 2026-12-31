import type { Role } from '../entities/role.entity';
import type { User } from '../../users/entities/user.entity';
export type RoleRecord = Role & { permission_ids: string[] };
export type RbacUserRecord = Pick<User, 'id' | 'email' | 'is_active' | 'authorization_version'> & {
  role_ids: string[];
};
export interface RbacPage<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type AuthorizationProfileRecord = Pick<User, 'id' | 'email' | 'authorization_version'> & {
  roles: Pick<Role, 'id' | 'code' | 'name'>[];
  permissions: string[];
};
