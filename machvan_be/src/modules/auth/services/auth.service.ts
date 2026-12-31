import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { hash, verify } from 'argon2';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { isUUID } from 'class-validator';
import { DataSource } from 'typeorm';
import { authConfig } from '../../../config/auth.config';
import { AuthorizationProfileService } from '../../authorization/services/authorization-profile.service';
import { AuthorizationProfileDto } from '../../authorization/dto/response/authorization-profile.dto';
import { UsersService } from '../../users/services/users.service';
import { LoginDto } from '../dto/request/login.dto';
import { AuthSession } from '../entities/auth-session.entity';
import { InvalidCredentialsException, InvalidSessionException } from '../exceptions/auth.exception';
import { toAuthResponse } from '../mapper/auth.mapper';
import { AuthSessionRepository } from '../repositories/auth-session.repository';
import { AuthRateLimitRepository } from '../repositories/auth-rate-limit.repository';

function digest(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

@Injectable()
export class AuthService {
  private readonly config = authConfig();
  private readonly dummyHash = hash(randomBytes(32));

  constructor(
    private readonly users: UsersService,
    private readonly sessions: AuthSessionRepository,
    private readonly limits: AuthRateLimitRepository,
    private readonly source: DataSource,
    private readonly jwt: JwtService,
    private readonly authorization: AuthorizationProfileService,
  ) {}

  async login(dto: LoginDto, ip: string) {
    await this.limits.consume('login-ip', ip, 60);
    await this.limits.consume('login-email', dto.email, 10);
    const candidate = await this.users.findForLogin(dto.email);
    const valid = await verify(candidate?.password_hash ?? (await this.dummyHash), dto.password);
    if (!valid || !candidate?.is_active) throw new InvalidCredentialsException();

    return this.source.transaction(async (manager) => {
      const user = await this.users.findActiveForSession(candidate.id, manager);
      if (!user || user.password_hash !== candidate.password_hash)
        throw new InvalidCredentialsException();
      const token = randomBytes(32).toString('hex');
      const expires = new Date(Date.now() + this.config.sessionTtl * 1000);
      const session = await this.sessions.create(manager, user.id, digest(token), expires);
      const profile = await this.authorization.profile(user.id, manager);
      if (!profile) throw new InvalidCredentialsException();
      return this.issue(profile, session, token);
    });
  }

  async refresh(raw: unknown, ip: string) {
    await this.limits.consume('refresh-ip', ip, 120);
    if (typeof raw !== 'string' || !/^[a-f0-9]{64}$/.test(raw)) throw new InvalidSessionException();
    return this.source.transaction(async (manager) => {
      const token = randomBytes(32).toString('hex');
      const session = await this.sessions.rotate(manager, digest(raw), digest(token));
      if (!session) throw new InvalidSessionException();
      const profile = await this.authorization.profile(session.user_id, manager);
      if (!profile) throw new InvalidSessionException();
      return this.issue(profile, session, token);
    });
  }

  async me(id: string) {
    const profile = await this.authorization.profile(id);
    if (!profile) throw new InvalidSessionException();
    return profile;
  }

  logout(userId: string, sessionId: string) {
    return this.sessions.revoke(sessionId, userId);
  }

  async logoutCredentials(raw: unknown, authorization?: string) {
    if (typeof raw === 'string' && /^[a-f0-9]{64}$/.test(raw)) {
      await this.sessions.revokeByRefreshHash(digest(raw));
    }
    const bearer = /^Bearer ([^\s]+)$/i.exec(authorization ?? '')?.[1];
    if (!bearer) return;
    let claims: { sub?: string; sid?: string };
    try {
      claims = await this.jwt.verifyAsync(bearer);
    } catch {
      return;
    }
    if (
      typeof claims.sub === 'string' &&
      isUUID(claims.sub) &&
      typeof claims.sid === 'string' &&
      isUUID(claims.sid)
    ) {
      await this.logout(claims.sub, claims.sid);
    }
  }

  isSessionActive(sessionId: string, userId: string) {
    return this.sessions.isActive(sessionId, userId);
  }

  private issue(user: AuthorizationProfileDto, session: AuthSession, refreshToken: string) {
    const now = Math.floor(Date.now() / 1000);
    const ttl = Math.min(
      this.config.accessTtl,
      Math.floor(session.expires_at.getTime() / 1000) - now,
    );
    if (ttl <= 0) throw new InvalidSessionException();
    const access = this.jwt.sign(
      { sub: user.id, sid: session.id, iat: now },
      { expiresIn: ttl, jwtid: randomUUID() },
    );
    return {
      refreshToken,
      data: toAuthResponse(user, access, ttl, session.expires_at),
    };
  }
}
