import { SetMetadata } from '@nestjs/common';
import type { Permission, Role } from '../authorization/authorization';
export const ROLES_KEY = 'machvan:roles';
export const PERMISSIONS_KEY = 'machvan:permissions';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
export const RequirePermissions = (...permissions: Permission[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);
