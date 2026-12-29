import 'dotenv/config';

export function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

export function jwtOptions() {
  const secret = requiredEnv('JWT_SECRET');
  if (Buffer.byteLength(secret) < 32) throw new Error('JWT_SECRET must be at least 32 bytes');
  const issuer = requiredEnv('JWT_ISSUER');
  const audience = requiredEnv('JWT_AUDIENCE');
  return {
    secret,
    verifyOptions: { issuer, audience, algorithms: ['HS256' as const] },
    signOptions: { issuer, audience, algorithm: 'HS256' as const, expiresIn: 3600 },
  };
}
