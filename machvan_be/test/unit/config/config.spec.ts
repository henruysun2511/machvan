import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { appConfig } from '../../../src/config/app.config';
import { authConfig } from '../../../src/config/auth.config';
import { databaseConfig } from '../../../src/config/database.config';
import { jwtOptions } from '../../../src/config/jwt.config';
import { validateEnv } from '../../../src/config/validation.schema';

const original = process.env;
const keys = [
  'NODE_ENV',
  'PORT',
  'AUTH_ACCESS_TTL_SECONDS',
  'AUTH_SESSION_TTL_SECONDS',
  'AUTH_ALLOWED_ORIGINS',
  'DATABASE_URL',
  'JWT_SECRET',
  'JWT_ISSUER',
  'JWT_AUDIENCE',
  'TEST_DATABASE_URL',
];

beforeEach(() => {
  process.env = { ...original };
  for (const key of keys) delete process.env[key];
});
afterEach(() => {
  process.env = original;
});

describe('Runtime configuration', () => {
  it('preserves the development defaults and secure staging/production cookies', () => {
    expect(appConfig()).toMatchObject({ port: 3001, swaggerEnabled: true, secureCookies: false });
    expect(authConfig()).toMatchObject({
      accessTtl: 900,
      sessionTtl: 604800,
      origins: ['http://localhost:3000', 'http://localhost:5173'],
    });
    process.env.NODE_ENV = 'staging';
    expect(authConfig()).toMatchObject({ secureCookies: true, origins: [] });
    expect(appConfig().swaggerEnabled).toBe(true);
    process.env.NODE_ENV = 'production';
    expect(appConfig().swaggerEnabled).toBe(false);
  });

  it('validates the typed port, TTL and allowed origins', () => {
    process.env.PORT = '65536';
    expect(() => appConfig()).toThrow('Invalid PORT');
    process.env.PORT = '3001';
    process.env.AUTH_ACCESS_TTL_SECONDS = '0';
    expect(() => authConfig()).toThrow('Invalid AUTH_ACCESS_TTL_SECONDS');
    process.env.AUTH_ACCESS_TTL_SECONDS = '42';
    process.env.AUTH_ALLOWED_ORIGINS = 'https://example.test/path';
    expect(() => authConfig()).toThrow('Invalid AUTH_ALLOWED_ORIGINS');
    process.env.AUTH_ALLOWED_ORIGINS = 'https://example.test, http://localhost:5173';
    expect(authConfig()).toMatchObject({
      accessTtl: 42,
      origins: ['https://example.test', 'http://localhost:5173'],
    });
  });

  it('rejects misspelled environments and non-PostgreSQL URLs', () => {
    process.env.NODE_ENV = 'prod';
    expect(() => appConfig()).toThrow('Invalid NODE_ENV');
    process.env.NODE_ENV = 'development';
    process.env.DATABASE_URL = 'https://example.test/db';
    expect(() => databaseConfig()).toThrow('Invalid DATABASE_URL');
    process.env.NODE_ENV = 'production';
    expect(() => authConfig()).toThrow('AUTH_ALLOWED_ORIGINS is required');
  });

  it('requires database and JWT values without requiring the test database', () => {
    expect(() => validateEnv()).toThrow('Missing environment variable DATABASE_URL');
    process.env.DATABASE_URL = 'postgresql://localhost/machvan';
    expect(databaseConfig().url).toBe(process.env.DATABASE_URL);
    process.env.JWT_SECRET = 'short';
    expect(() => jwtOptions()).toThrow('JWT_SECRET must be at least 32 bytes');
    process.env.JWT_SECRET = 'x'.repeat(32);
    process.env.JWT_ISSUER = 'test';
    process.env.JWT_AUDIENCE = 'test-api';
    expect(() => validateEnv()).not.toThrow();
    expect(jwtOptions().signOptions).toMatchObject({
      issuer: 'test',
      audience: 'test-api',
      expiresIn: 3600,
    });
  });

  it('keeps application environment access inside config/env.ts', () => {
    const src = join(__dirname, '../../../src');
    const violations: string[] = [];
    function walk(dir: string) {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) walk(path);
        else if (
          entry.name.endsWith('.ts') &&
          path !== join(src, 'config/env.ts') &&
          /\bprocess\.env\b/.test(readFileSync(path, 'utf8'))
        )
          violations.push(path);
      }
    }
    walk(src);
    expect(violations).toEqual([]);
  });
});
