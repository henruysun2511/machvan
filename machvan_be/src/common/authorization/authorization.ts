// Stable API capability identifiers, not role grants. Grants live exclusively in PostgreSQL.
export enum Permission {
  PRODUCT_READ = 'products:read',
  PRODUCT_WRITE = 'products:write',
  ROLE_READ = 'roles:read',
  ROLE_WRITE = 'roles:write',
  ROLE_DELETE = 'roles:delete',
  ROLE_ASSIGN_PERMISSIONS = 'roles:assign-permissions',
  PERMISSION_READ = 'permissions:read',
  USER_READ = 'users:read',
  USER_ASSIGN_ROLES = 'users:assign-roles',
}
export const MANAGEMENT_PERMISSIONS = [
  Permission.ROLE_READ,
  Permission.ROLE_WRITE,
  Permission.ROLE_ASSIGN_PERMISSIONS,
  Permission.PERMISSION_READ,
  Permission.USER_READ,
  Permission.USER_ASSIGN_ROLES,
];
