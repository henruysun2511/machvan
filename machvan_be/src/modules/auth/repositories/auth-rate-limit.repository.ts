import { HttpStatus, Injectable } from '@nestjs/common';
import { createHash } from 'node:crypto';
import { DataSource } from 'typeorm';
import { AppError } from '../../../common/errors/app.error';
import { AUTH_ERROR } from '../constants/auth.constant';

@Injectable()
export class AuthRateLimitRepository {
  constructor(private readonly source: DataSource) {}

  async consume(bucket: string, identifier: string, limit: number): Promise<void> {
    const key = bucket + ':' + createHash('sha256').update(identifier).digest('hex');
    // Each upsert consumes one attempt across all backend instances.
    const [row]: { hits: number }[] = await this.source.query(
      `
      INSERT INTO auth_rate_limits (key, hits, expires_at) VALUES ($1, 1, now() + interval '1 minute')
      ON CONFLICT (key) DO UPDATE SET
        hits = CASE WHEN auth_rate_limits.expires_at <= now() THEN 1 ELSE auth_rate_limits.hits + 1 END,
        expires_at = CASE WHEN auth_rate_limits.expires_at <= now() THEN EXCLUDED.expires_at ELSE auth_rate_limits.expires_at END
      RETURNING hits`,
      [key],
    );
    if (row.hits === 1)
      await this.source.query('DELETE FROM auth_rate_limits WHERE expires_at <= now()');
    if (row.hits > limit)
      throw new AppError({
        statusCode: HttpStatus.TOO_MANY_REQUESTS,
        code: AUTH_ERROR.rateLimited,
        message: 'Quá nhiều yêu cầu. Vui lòng thử lại sau.',
      });
  }
}
