import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Permission } from '../authorization/authorization';
import { AUTHENTICATED_ONLY_KEY, PERMISSIONS_KEY } from '../decorators/authorization.decorator';
import { PUBLIC_ROUTE } from '../decorators/public.decorator';
import type { AuthenticatedRequest } from '../decorators/current-user.decorator';
import { AuthorizationRepository } from '../../modules/rbac/repositories/authorization.repository';
import { PermissionDeniedException } from '../errors/permission-denied.exception';

@Injectable()
export class AuthorizationGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly authorization: AuthorizationRepository,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const targets = [context.getHandler(), context.getClass()];
    if (this.reflector.getAllAndOverride<boolean>(PUBLIC_ROUTE, targets)) return true;
    const required = this.reflector.getAllAndMerge<Permission[]>(PERMISSIONS_KEY, targets) ?? [];
    const id = context.switchToHttp().getRequest<AuthenticatedRequest>().user?.id;
    if (
      !id ||
      (!required.length &&
        !this.reflector.getAllAndOverride<boolean>(AUTHENTICATED_ONLY_KEY, targets))
    )
      throw new PermissionDeniedException();
    const profile = await this.authorization.profile(id);
    if (!profile || !required.every((p) => profile.permissions.includes(p)))
      throw new PermissionDeniedException();
    return true;
  }
}
