import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Permission } from '@/common/authorization/authorization';
import { AuthenticatedOnly, RequirePermissions } from '@/common/decorators/authorization.decorator';
import { Public } from '@/common/decorators/public.decorator';
import { AuthorizationGuard } from '@/common/guards/authorization.guard';
import { AuthorizationProfileService } from '@/modules/authorization/services/authorization-profile.service';

class Routes {
  @RequirePermissions(Permission.PRODUCT_READ) read() {}
  @AuthenticatedOnly() me() {}
  @Public() publicRoute() {}
  unmarked() {}
}

describe('AuthorizationGuard', () => {
  const repo = { profile: jest.fn() };
  const guard = new AuthorizationGuard(
    new Reflector(),
    repo as unknown as AuthorizationProfileService,
  );
  const context = (route: keyof Routes, id?: string) =>
    ({
      getHandler: () => Routes.prototype[route],
      getClass: () => Routes,
      switchToHttp: () => ({ getRequest: () => ({ user: id ? { id } : undefined }) }),
    }) as unknown as ExecutionContext;
  beforeEach(() => jest.resetAllMocks());
  it('denies by default and missing identity', async () => {
    await expect(guard.canActivate(context('unmarked', 'u'))).rejects.toMatchObject({
      code: 'FORBIDDEN_PERMISSION',
    });
    await expect(guard.canActivate(context('read'))).rejects.toMatchObject({
      code: 'FORBIDDEN_PERMISSION',
    });
  });
  it('uses current database permissions; does not trust role names', async () => {
    repo.profile.mockResolvedValue({ roles: [{ code: 'admin' }], permissions: [] });
    await expect(guard.canActivate(context('read', 'u'))).rejects.toMatchObject({
      code: 'FORBIDDEN_PERMISSION',
    });
    repo.profile.mockResolvedValue({
      roles: [{ code: 'custom' }],
      permissions: [Permission.PRODUCT_READ],
    });
    await expect(guard.canActivate(context('read', 'u'))).resolves.toBe(true);
    expect(repo.profile).toHaveBeenCalledTimes(2);
  });
  it('allows explicit public and authenticated-only routes', async () => {
    await expect(guard.canActivate(context('publicRoute'))).resolves.toBe(true);
    expect(repo.profile).not.toHaveBeenCalled();
    repo.profile.mockResolvedValue({ permissions: [] });
    await expect(guard.canActivate(context('me', 'u'))).resolves.toBe(true);
  });
});
