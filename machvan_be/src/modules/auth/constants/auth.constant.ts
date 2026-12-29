export const REFRESH_COOKIE = 'machvan_refresh';
export const AUTH_PATH = '/api/v1/auth';
export const AUTH_ERROR = {
  invalidCredentials: 'INVALID_CREDENTIALS',
  invalidSession: 'INVALID_SESSION',
  invalidOrigin: 'INVALID_ORIGIN',
  rateLimited: 'AUTH_RATE_LIMITED',
} as const;
