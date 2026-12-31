import 'reflect-metadata';
import { randomBytes, randomUUID } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import { hash } from 'argon2';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { createApp } from '../../src/bootstrap';
import { testDatabaseConfig } from '../../src/config/test.config';
import { databaseOptions } from '../../src/infrastructure/database/options';
import { REFRESH_COOKIE } from '../../src/modules/auth/constants/auth.constant';

describe('Auth HTTP API with PostgreSQL', () => {
  const schema = 'auth_test_' + randomUUID().replace(/-/g, '');
  const base = '/api/v1/auth';
  const email = 'admin@machvan.test';
  const password = 'Password@123';
  let app: INestApplication;
  let admin: DataSource;
  let migrations: DataSource;

  const api = () => request(app.getHttpServer());

  beforeAll(async () => {
    const url = new URL(testDatabaseConfig().url);
    admin = await new DataSource({
      type: 'postgres',
      url: url.href,
      installExtensions: false,
    }).initialize();
    await admin.query(`CREATE SCHEMA "${schema}"`);
    url.searchParams.set('options', '-c search_path=' + schema);
    process.env.DATABASE_URL = url.href;
    process.env.JWT_SECRET = randomBytes(48).toString('hex');
    process.env.JWT_ISSUER = 'machvan-test';
    process.env.JWT_AUDIENCE = 'auth-test';
    migrations = await new DataSource(databaseOptions()).initialize();
    await migrations.runMigrations();
    await migrations.query(
      `INSERT INTO users (email, password_hash, is_active) VALUES ($1, $2, true)`,
      [email, await hash(password)],
    );

    app = await createApp();
    await app.init();
  }, 30000);

  afterAll(async () => {
    try {
      await app?.close();
      if (migrations?.isInitialized) await migrations.destroy();
    } finally {
      if (admin?.isInitialized) {
        try {
          await admin.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);
        } finally {
          await admin.destroy();
        }
      }
    }
  });

  it('logs in, refreshes with HttpOnly cookie rotation, and revokes session on logout', async () => {
    const agent = request.agent(app.getHttpServer());

    await agent.post(`${base}/login`).send({ email, password: 'wrong' }).expect(401);

    const loginRes = await agent.post(`${base}/login`).send({ email, password }).expect(200);
    expect(loginRes.body.data).toMatchObject({
      token_type: 'Bearer',
      access_token: expect.any(String),
      expires_in: expect.any(Number),
      user: { email },
    });
    const loginCookies = loginRes.headers['set-cookie'] as unknown as string[];
    const firstCookie = loginCookies?.find((c) => c.startsWith(`${REFRESH_COOKIE}=`));
    expect(firstCookie).toContain('HttpOnly');

    const access1 = loginRes.body.data.access_token as string;
    await api().get('/api/v1/products').set('Authorization', `Bearer ${access1}`).expect(200);

    const refreshRes = await agent.post(`${base}/refresh`).expect(200);
    const access2 = refreshRes.body.data.access_token as string;
    expect(access2).toEqual(expect.any(String));

    // Reusing the rotated first refresh cookie must fail
    await api().post(`${base}/refresh`).set('Cookie', firstCookie!).expect(401);

    await agent.post(`${base}/logout`).set('Authorization', `Bearer ${access2}`).expect(204);

    // Revoked session's access token and refresh cookie must both be rejected
    await api().get('/api/v1/products').set('Authorization', `Bearer ${access2}`).expect(401);
    await agent.post(`${base}/refresh`).expect(401);
  });

  it('revokes cookie-only logout even without an access token and is idempotent', async () => {
    const agent = request.agent(app.getHttpServer());
    const login = await agent.post(`${base}/login`).send({ email, password }).expect(200);
    const cookie = (login.headers['set-cookie'] as unknown as string[])[0];
    await agent.post(`${base}/logout`).expect(204);
    await api().post(`${base}/refresh`).set('Cookie', cookie).expect(401);
    await api()
      .get('/api/v1/products')
      .set('Authorization', `Bearer ${login.body.data.access_token}`)
      .expect(401);
    await agent.post(`${base}/logout`).expect(204);
  });

  it('blocks cross-origin cookie logout without revoking session', async () => {
    const agent = request.agent(app.getHttpServer());
    await agent.post(`${base}/login`).send({ email, password }).expect(200);
    await agent.post(`${base}/logout`).set('Origin', 'https://evil.example.com').expect(403);
    await agent.post(`${base}/refresh`).expect(200);
    await agent.post(`${base}/logout`).expect(204);
  });

  it('blocks disallowed origins via AuthOriginGuard', async () => {
    await api()
      .post(`${base}/login`)
      .set('Origin', 'https://evil.example.com')
      .send({ email, password })
      .expect(403);
  });
});
