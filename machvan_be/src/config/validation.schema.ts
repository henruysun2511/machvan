import { appConfig } from './app.config';
import { authConfig } from './auth.config';
import { databaseConfig } from './database.config';
import { jwtOptions } from './jwt.config';

/** Validate every required runtime config before Nest creates connections. */
export function validateEnv(): void {
  appConfig();
  databaseConfig();
  jwtOptions();
  authConfig();
}
