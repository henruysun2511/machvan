function seconds(name: string, fallback: number): number {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isSafeInteger(value) || value < 1 || value > 31536000) throw new Error(`Invalid ${name}`);
  return value;
}

export function authConfig() {
  const secureCookies = ['production', 'staging'].includes(process.env.NODE_ENV ?? '');
  const defaults = secureCookies ? '' : 'http://localhost:3000,http://localhost:5173';
  const origins = (process.env.AUTH_ALLOWED_ORIGINS ?? defaults).split(',').map(s => s.trim()).filter(Boolean);
  for (const origin of origins) {
    const url = new URL(origin);
    if (url.origin !== origin || !['http:', 'https:'].includes(url.protocol)) throw new Error('Invalid AUTH_ALLOWED_ORIGINS');
  }
  return {
    accessTtl: seconds('AUTH_ACCESS_TTL_SECONDS', 900),
    sessionTtl: seconds('AUTH_SESSION_TTL_SECONDS', 604800),
    origins, secureCookies,
  };
}
