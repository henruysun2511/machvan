import { SetMetadata } from '@nestjs/common';
import type { Permission } from '../authorization/authorization';
export const PERMISSIONS_KEY = 'machvan:permissions';
export const AUTHENTICATED_ONLY_KEY = 'machvan:authenticated-only';
export const AuthenticatedOnly = () => SetMetadata(AUTHENTICATED_ONLY_KEY, true);
export const RequirePermissions = (...permissions: Permission[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);
