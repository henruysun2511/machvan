import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, IsNull, MoreThan, Repository } from 'typeorm';
import { AuthSession } from '../entities/auth-session.entity';

@Injectable()
export class AuthSessionRepository {
  constructor(@InjectRepository(AuthSession) private readonly sessions: Repository<AuthSession>) {}

  create(manager: EntityManager, userId: string, hash: string, expiresAt: Date) {
    return manager.save(
      AuthSession,
      manager.create(AuthSession, {
        user_id: userId,
        refresh_token_hash: hash,
        expires_at: expiresAt,
      }),
    );
  }

  isActive(id: string, userId: string) {
    return this.sessions.exists({
      where: {
        id,
        user_id: userId,
        user: { is_active: true },
        revoked_at: IsNull(),
        expires_at: MoreThan(new Date()),
      },
    });
  }

  async rotate(manager: EntityManager, oldHash: string, nextHash: string) {
    const session = await manager
      .createQueryBuilder(AuthSession, 'session')
      .innerJoinAndSelect('session.user', 'account', 'account.is_active = true')
      .where('session.refresh_token_hash = :oldHash', { oldHash })
      .andWhere('session.revoked_at IS NULL AND session.expires_at > clock_timestamp()')
      .setLock('pessimistic_write', undefined, ['session'])
      .getOne();
    if (!session) return null;
    await manager.update(AuthSession, session.id, { refresh_token_hash: nextHash });
    return session;
  }

  async revokeByRefreshHash(hash: string): Promise<void> {
    await this.sessions.update(
      { refresh_token_hash: hash, revoked_at: IsNull() },
      { revoked_at: new Date() },
    );
  }

  async revoke(id: string, userId: string): Promise<void> {
    await this.sessions.update(
      { id, user_id: userId, revoked_at: IsNull() },
      { revoked_at: new Date() },
    );
  }
}
