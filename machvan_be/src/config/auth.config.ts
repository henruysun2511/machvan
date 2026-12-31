import { appConfig } from './app.config';
import { integerEnv, readEnv } from './env';

export function authConfig() {
  const { secureCookies, isProduction } = appConfig();
  const defaults = secureCookies ? '' : 'http://localhost:3000,http://localhost:5173';
  const origins = readEnv('AUTH_ALLOWED_ORIGINS', defaults)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (isProduction && origins.length === 0)
    throw new Error('AUTH_ALLOWED_ORIGINS is required in production');
  for (const origin of origins) {
    const url = new URL(origin);
    if (url.origin !== origin || !['http:', 'https:'].includes(url.protocol))
      throw new Error('Invalid AUTH_ALLOWED_ORIGINS');
  }
  return {
    accessTtl: integerEnv('AUTH_ACCESS_TTL_SECONDS', 900, 1, 31536000),
    sessionTtl: integerEnv('AUTH_SESSION_TTL_SECONDS', 604800, 1, 31536000),
    origins,
    secureCookies,
  };
}
