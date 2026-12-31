import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { AuthService } from '@/modules/auth/services/auth.service';

describe('JwtAuthGuard', () => {
  const reflector = { getAllAndOverride: jest.fn() };
  const jwt = { verifyAsync: jest.fn() };
  const auth = { isSessionActive: jest.fn() };
  const guard = new JwtAuthGuard(
    reflector as unknown as Reflector,
    jwt as unknown as JwtService,
    auth as unknown as AuthService,
  );

  const mockContext = (authorization?: string) => {
    const request: { headers: { authorization?: string }; user?: unknown } = {
      headers: authorization ? { authorization } : {},
    };
    const context = {
      getHandler: () => 'handler',
      getClass: () => 'class',
      switchToHttp: () => ({ getRequest: () => request }),
    } as unknown as ExecutionContext;
    return { context, request };
  };

  beforeEach(() => jest.resetAllMocks());

  it('allows @Public() routes without token', async () => {
    reflector.getAllAndOverride.mockReturnValue(true);
    const { context } = mockContext();
    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(jwt.verifyAsync).not.toHaveBeenCalled();
  });

  it('rejects missing token or inactive session', async () => {
    reflector.getAllAndOverride.mockReturnValue(false);
    await expect(guard.canActivate(mockContext().context)).rejects.toThrow(UnauthorizedException);

    jwt.verifyAsync.mockResolvedValue({
      sub: '11111111-1111-4111-8111-111111111111',
      sid: '22222222-2222-4222-8222-222222222222',
      exp: 9999999999,
    });
    auth.isSessionActive.mockResolvedValue(false);
    await expect(guard.canActivate(mockContext('Bearer valid').context)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('propagates a database failure rather than reporting invalid credentials', async () => {
    reflector.getAllAndOverride.mockReturnValue(false);
    jwt.verifyAsync.mockResolvedValue({
      sub: '11111111-1111-4111-8111-111111111111',
      sid: '22222222-2222-4222-8222-222222222222',
      exp: 9999999999,
    });
    const failure = new Error('database unavailable');
    auth.isSessionActive.mockRejectedValue(failure);
    await expect(guard.canActivate(mockContext('Bearer valid').context)).rejects.toBe(failure);
  });

  it('attaches user id and session_id when session is active', async () => {
    reflector.getAllAndOverride.mockReturnValue(false);
    const sub = '11111111-1111-4111-8111-111111111111';
    const sid = '22222222-2222-4222-8222-222222222222';
    jwt.verifyAsync.mockResolvedValue({ sub, sid, exp: 9999999999 });
    auth.isSessionActive.mockResolvedValue(true);
    const { context, request } = mockContext('Bearer valid');

    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(request.user).toEqual({ id: sub, session_id: sid });
  });
});
