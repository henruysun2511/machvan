// API capability identifiers. The user's grants are provided by the backend.
export const Permission = {
  PRODUCT_READ: 'products:read',
  PRODUCT_WRITE: 'products:write',
  ROLE_READ: 'roles:read',
  ROLE_WRITE: 'roles:write',
  ROLE_DELETE: 'roles:delete',
  ROLE_ASSIGN_PERMISSIONS: 'roles:assign-permissions',
  PERMISSION_READ: 'permissions:read',
  USER_READ: 'users:read',
  USER_ASSIGN_ROLES: 'users:assign-roles',
} as const;
export type PermissionCode = (typeof Permission)[keyof typeof Permission];
