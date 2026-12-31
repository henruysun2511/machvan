import { integerEnv, requiredEnv } from './env';

export function databaseConfig() {
  const url = requiredEnv('DATABASE_URL');
  const parsed = new URL(url);
  if (!['postgres:', 'postgresql:'].includes(parsed.protocol) || !parsed.hostname)
    throw new Error('Invalid DATABASE_URL: PostgreSQL URL required');
  return {
    url,
    poolSize: integerEnv('DB_POOL_SIZE', 10, 1, 100),
    connectTimeoutMs: integerEnv('DB_CONNECT_TIMEOUT_MS', 5000, 1, 120000),
    statementTimeoutMs: integerEnv('DB_STATEMENT_TIMEOUT_MS', 30000, 1, 600000),
  };
}
