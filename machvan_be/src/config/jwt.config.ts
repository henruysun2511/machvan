import { appConfig } from './app.config';
import { requiredEnv } from './env';

export function jwtOptions() {
  const secret = requiredEnv('JWT_SECRET');
  if (Buffer.byteLength(secret) < 32) throw new Error('JWT_SECRET must be at least 32 bytes');
  if (
    appConfig().isProduction &&
    (/^(.)\1+$/.test(secret) || /change.?me|replace.?me|example|placeholder/i.test(secret))
  )
    throw new Error('Invalid JWT_SECRET in production');
  const issuer = requiredEnv('JWT_ISSUER');
  const audience = requiredEnv('JWT_AUDIENCE');
  return {
    secret,
    verifyOptions: { issuer, audience, algorithms: ['HS256' as const] },
    signOptions: { issuer, audience, algorithm: 'HS256' as const, expiresIn: 3600 },
  };
}
