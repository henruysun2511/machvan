import { requiredEnv } from './env';

/** Test suites only. Never required for application startup. */
export function testDatabaseConfig() {
  return { url: requiredEnv('TEST_DATABASE_URL') };
}
