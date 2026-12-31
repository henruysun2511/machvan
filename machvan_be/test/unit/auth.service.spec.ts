import { AuthorizationProfileService } from '@/modules/authorization/services/authorization-profile.service';
import { JwtService } from '@nestjs/jwt';
import { hash } from 'argon2';
import { DataSource } from 'typeorm';
import { AuthService } from '@/modules/auth/services/auth.service';
import { AuthSession } from '@/modules/auth/entities/auth-session.entity';
import { AuthRateLimitRepository } from '@/modules/auth/repositories/auth-rate-limit.repository';
import { AuthSessionRepository } from '@/modules/auth/repositories/auth-session.repository';
import { User } from '@/modules/users/entities/user.entity';
import { UsersService } from '@/modules/users/services/users.service';

describe('AuthService', () => {
  const users = { findForLogin: jest.fn(), findActiveForSession: jest.fn() };
  const sessions = { create: jest.fn(), rotate: jest.fn(), revoke: jest.fn() };
  const limits = { consume: jest.fn() };
  const source = { transaction: jest.fn((cb: (manager: unknown) => unknown) => cb({})) };
  const jwt = { sign: jest.fn(() => 'signed-jwt') };

  const authorization = {
    profile: jest.fn(async (id: string) => ({
      id,
      email: 'admin@machvan.vn',
      role: null,
      roles: [],
      permissions: [],
      authorization_version: 1,
    })),
  };
  const service = new AuthService(
    users as unknown as UsersService,
    sessions as unknown as AuthSessionRepository,
    limits as unknown as AuthRateLimitRepository,
    source as unknown as DataSource,
    jwt as unknown as JwtService,
    authorization as unknown as AuthorizationProfileService,
  );

  const user = (overrides: Partial<User> = {}) =>
    Object.assign(new User(), {
      id: '11111111-1111-4111-8111-111111111111',
      email: 'admin@machvan.vn',
      password_hash: 'hashed',
      is_active: true,
      ...overrides,
    });

  const session = (u: User) =>
    Object.assign(new AuthSession(), {
      id: '22222222-2222-4222-8222-222222222222',
      user_id: u.id,
      user: u,
      expires_at: new Date(Date.now() + 60_000),
      revoked_at: null,
    });

  beforeEach(() => {
    jest.resetAllMocks();
    limits.consume.mockResolvedValue(undefined);
    source.transaction.mockImplementation((cb: (manager: unknown) => unknown) => cb({}));
    jwt.sign.mockReturnValue('signed-jwt');
    authorization.profile.mockImplementation(async (id) => ({
      id,
      email: 'admin@machvan.vn',
      role: null,
      roles: [],
      permissions: [],
      authorization_version: 1,
    }));
  });

  it('logs in active user with valid password and issues token pair', async () => {
    const passwordHash = await hash('Secret@123');
    const active = user({ password_hash: passwordHash });
    users.findForLogin.mockResolvedValue(active);
    users.findActiveForSession.mockResolvedValue(active);
    sessions.create.mockResolvedValue(session(active));

    const result = await service.login(
      { email: 'admin@machvan.vn', password: 'Secret@123' },
      '127.0.0.1',
    );

    expect(limits.consume).toHaveBeenCalledWith('login-ip', '127.0.0.1', 60);
    expect(limits.consume).toHaveBeenCalledWith('login-email', 'admin@machvan.vn', 10);
    expect(result.refreshToken).toMatch(/^[a-f0-9]{64}$/);
    expect(result.data).toMatchObject({
      access_token: 'signed-jwt',
      token_type: 'Bearer',
      user: { id: active.id, email: active.email },
    });
  });

  it('rejects invalid password or inactive user', async () => {
    const passwordHash = await hash('Secret@123');
    users.findForLogin.mockResolvedValue(user({ password_hash: passwordHash }));
    await expect(
      service.login({ email: 'admin@machvan.vn', password: 'WrongPassword' }, '127.0.0.1'),
    ).rejects.toMatchObject({ code: 'INVALID_CREDENTIALS' });

    users.findForLogin.mockResolvedValue(user({ password_hash: passwordHash, is_active: false }));
    await expect(
      service.login({ email: 'admin@machvan.vn', password: 'Secret@123' }, '127.0.0.1'),
    ).rejects.toMatchObject({ code: 'INVALID_CREDENTIALS' });
  });

  it('rotates valid refresh token and rejects malformed or revoked token', async () => {
    await expect(service.refresh('not-a-hex-token', '127.0.0.1')).rejects.toMatchObject({
      code: 'INVALID_SESSION',
    });

    const active = user();
    sessions.rotate.mockResolvedValue(session(active));
    const rotated = await service.refresh('a'.repeat(64), '127.0.0.1');
    expect(rotated.refreshToken).toMatch(/^[a-f0-9]{64}$/);
    expect(rotated.data.access_token).toBe('signed-jwt');

    sessions.rotate.mockResolvedValue(null);
    await expect(service.refresh('b'.repeat(64), '127.0.0.1')).rejects.toMatchObject({
      code: 'INVALID_SESSION',
    });
  });

  it('revokes session on logout', async () => {
    sessions.revoke.mockResolvedValue(undefined);
    await service.logout('user-1', 'session-1');
    expect(sessions.revoke).toHaveBeenCalledWith('session-1', 'user-1');
  });
});
