import { requiredEnv } from './env';

/** Shared by Nest application and TypeORM migration/CLI. */
export function databaseConfig() {
  return { url: requiredEnv('DATABASE_URL') };
}
