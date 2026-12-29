import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAuth1798000000001 implements MigrationInterface {
  async up(runner: QueryRunner): Promise<void> {
    await runner.query(`CREATE TABLE users (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      email varchar(254) NOT NULL UNIQUE CHECK (email = lower(trim(email))),
      password_hash text NOT NULL,
      is_active boolean NOT NULL DEFAULT true
    )`);
    await runner.query(`CREATE TABLE auth_sessions (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      refresh_token_hash varchar(64) NOT NULL UNIQUE,
      expires_at timestamptz NOT NULL,
      revoked_at timestamptz
    )`);
    await runner.query('CREATE INDEX idx_auth_sessions_user ON auth_sessions(user_id)');
    await runner.query(`CREATE TABLE auth_rate_limits (
      key text PRIMARY KEY, hits integer NOT NULL, expires_at timestamptz NOT NULL
    )`);
    await runner.query('CREATE INDEX idx_auth_rate_limits_expiry ON auth_rate_limits(expires_at)');
  }

  async down(runner: QueryRunner): Promise<void> {
    await runner.query('DROP TABLE auth_rate_limits');
    await runner.query('DROP TABLE auth_sessions');
    await runner.query('DROP TABLE users');
  }
}
