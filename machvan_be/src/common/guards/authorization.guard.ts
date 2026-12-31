import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLE_PERMISSIONS, type Permission, type Role } from '../authorization/authorization';
import { PERMISSIONS_KEY, ROLES_KEY } from '../decorators/authorization.decorator';
import type { AuthenticatedRequest } from '../decorators/current-user.decorator';
import { UsersService } from '../../modules/users/services/users.service';

@Injectable()
export class AuthorizationGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly users: UsersService,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const targets = [context.getHandler(), context.getClass()];
    const classRoles = this.reflector.get<Role[]>(ROLES_KEY, targets[1]);
    const handlerRoles = this.reflector.get<Role[]>(ROLES_KEY, targets[0]);
    const permissions = this.reflector.getAllAndMerge<Permission[]>(PERMISSIONS_KEY, targets) ?? [];
    if (!classRoles && !handlerRoles && permissions.length === 0) return true;
    const userId = context.switchToHttp().getRequest<AuthenticatedRequest>().user?.id;
    const role = userId ? await this.users.findActiveRole(userId) : undefined;
    const granted = role && ROLE_PERMISSIONS[role];
    if (
      !role ||
      !granted ||
      (classRoles && !classRoles.includes(role)) ||
      (handlerRoles && !handlerRoles.includes(role)) ||
      !permissions.every((p) => granted.includes(p))
    )
      throw new ForbiddenException();
    return true;
  }
}
