import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role, Permission } from '@/common/authorization/authorization';
import { Roles, RequirePermissions } from '@/common/decorators/authorization.decorator';
import { AuthorizationGuard } from '@/common/guards/authorization.guard';
import { UsersService } from '@/modules/users/services/users.service';

class Fixture {
  @Roles(Role.ADMIN)
  @RequirePermissions(Permission.PRODUCT_READ)
  restricted() {}
  @RequirePermissions(Permission.PRODUCT_WRITE)
  ownerCrud() {}
  unrestricted() {}
}
describe('AuthorizationGuard', () => {
  const users = { findActiveRole: jest.fn() };
  const guard = new AuthorizationGuard(new Reflector(), users as unknown as UsersService);
  function context(method: keyof Fixture, id?: string) {
    return {
      getHandler: () => Fixture.prototype[method],
      getClass: () => Fixture,
      switchToHttp: () => ({ getRequest: () => ({ user: id ? { id } : undefined }) }),
    } as unknown as ExecutionContext;
  }
  beforeEach(() => jest.resetAllMocks());
  it('denies missing actor and incorrect role', async () => {
    await expect(guard.canActivate(context('restricted'))).rejects.toThrow(ForbiddenException);
    users.findActiveRole.mockResolvedValue(Role.EDITOR);
    await expect(guard.canActivate(context('restricted', 'actor'))).rejects.toThrow(
      ForbiddenException,
    );
  });
  it('grants explicitly allowed permission and reads the current DB role', async () => {
    users.findActiveRole.mockResolvedValue(Role.EDITOR);
    await expect(guard.canActivate(context('ownerCrud', 'actor'))).resolves.toBe(true);
    users.findActiveRole.mockResolvedValue(Role.ADMIN);
    await expect(guard.canActivate(context('restricted', 'actor'))).resolves.toBe(true);
  });
  it('keeps unannotated routes unchanged', async () => {
    await expect(guard.canActivate(context('unrestricted'))).resolves.toBe(true);
    expect(users.findActiveRole).not.toHaveBeenCalled();
  });
});
