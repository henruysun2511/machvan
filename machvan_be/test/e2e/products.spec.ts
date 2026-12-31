import 'reflect-metadata';
import { randomBytes, randomUUID } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { createApp } from '../../src/bootstrap';
import { jwtOptions } from '../../src/config/jwt.config';
import { testDatabaseConfig } from '../../src/config/test.config';
import { databaseOptions } from '../../src/infrastructure/database/options';

describe('Products HTTP API with PostgreSQL', () => {
  const schema = 'product_test_' + randomUUID().replace(/-/g, '');
  const owner = randomUUID();
  const ownerSession = randomUUID();
  const otherUser = randomUUID();
  const otherSession = randomUUID();
  const base = '/api/v1/products';
  let app: INestApplication;
  let admin: DataSource;
  let migrations: DataSource;
  let authorization: string;
  let otherAuthorization: string;

  const product = () => ({ sku: randomUUID(), name: 'Sổ tay', price_vnd: '15000' });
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
    process.env.JWT_AUDIENCE = 'products-test';
    migrations = await new DataSource(databaseOptions()).initialize();
    expect((await migrations.query('SELECT current_schema() AS name'))[0].name).toBe(schema);
    await migrations.runMigrations();
    await migrations.undoLastMigration();
    await migrations.runMigrations();

    await migrations.query(
      `INSERT INTO users (id, email, password_hash, is_active) VALUES ($1, $2, 'hash', true), ($3, $4, 'hash', true)`,
      [owner, 'owner@machvan.test', otherUser, 'other@machvan.test'],
    );
    await migrations.query(
      `INSERT INTO auth_sessions (id, user_id, refresh_token_hash, expires_at) VALUES ($1, $2, $3, now() + interval '1 day'), ($4, $5, $6, now() + interval '1 day')`,
      [ownerSession, owner, 'a'.repeat(64), otherSession, otherUser, 'b'.repeat(64)],
    );

    app = await createApp();
    await app.init();
    const jwt = new JwtService(jwtOptions());
    authorization = 'Bearer ' + jwt.sign({ sub: owner, sid: ownerSession });
    otherAuthorization = 'Bearer ' + jwt.sign({ sub: otherUser, sid: otherSession });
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

  it('keeps health endpoints public and returns the standard envelope', async () => {
    for (const endpoint of ['live', 'ready']) {
      const response = await api()
        .get('/api/v1/health/' + endpoint)
        .expect(200);
      expect(response.body).toMatchObject({
        success: true,
        statusCode: 200,
        data: { status: 'ok' },
        request_id: expect.any(String),
      });
    }
  });

  it('requires a valid token and rejects an owner supplied in the body', async () => {
    const unauthenticated = await api().get(base).expect(401);
    expect(unauthenticated.body).toMatchObject({
      success: false,
      statusCode: 401,
      code: 'UNAUTHORIZED',
      message: expect.any(String),
      data: null,
      timestamp: expect.any(String),
      request_id: unauthenticated.headers['x-request-id'],
    });
    const expired = new JwtService(jwtOptions()).sign(
      { sub: owner, sid: ownerSession },
      { expiresIn: -1 },
    );
    await api()
      .get(base)
      .set('Authorization', 'Bearer ' + expired)
      .expect(401);
    const invalid = await api()
      .post(base)
      .set('Authorization', authorization)
      .send({ ...product(), user_id: owner })
      .expect(400);
    expect(invalid.body).toMatchObject({
      code: 'VALIDATION_ERROR',
      field_errors: { user_id: expect.any(Array) },
    });
  });

  it('creates, filters, updates and soft-deletes through the real HTTP pipeline', async () => {
    const input = { ...product(), name: 'Mẫu 50%_off!', description: 'Ghi chú', stock: 4 };
    const created = await api()
      .post(base)
      .set('Authorization', authorization)
      .send(input)
      .expect(201);
    expect(created.body).toEqual({
      success: true,
      statusCode: 201,
      message: expect.any(String),
      timestamp: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
      request_id: created.headers['x-request-id'],
      data: expect.any(Object),
    });
    const { id } = created.body.data;
    expect(created.body.data).toMatchObject({
      row_version: 1,
      price_vnd: '15000',
      sku: input.sku.toUpperCase(),
    });
    expect(created.body.data).not.toHaveProperty('user_id');
    const list = await api()
      .get(base)
      .set('Authorization', authorization)
      .query({ q: '50%_off!', in_stock: 'true', page_size: 1 })
      .expect(200);
    expect(list.body.data).toMatchObject({
      total: 1,
      items: [{ id }],
      pagination: {
        page: 1,
        page_size: 1,
        total: 1,
        total_pages: 1,
        has_next: false,
        has_previous: false,
      },
    });
    const detail = await api()
      .get(base + '/' + id)
      .set('Authorization', authorization)
      .expect(200);
    expect(detail.body).toMatchObject({ success: true, statusCode: 200, data: { id } });
    const updated = await api()
      .patch(base + '/' + id)
      .set('Authorization', authorization)
      .send({ row_version: 1, description: null, stock: 0 })
      .expect(200);
    expect(updated.body.data).toMatchObject({
      row_version: 2,
      description: null,
      stock: 0,
      name: input.name,
    });
    await api()
      .delete(base + '/' + id)
      .set('Authorization', authorization)
      .query({ row_version: 1 })
      .expect(409);
    await api()
      .delete(base + '/' + id)
      .set('Authorization', authorization)
      .query({ row_version: 2 })
      .expect(204, '');
    await api()
      .get(base + '/' + id)
      .set('Authorization', authorization)
      .expect(404);
    const audit = await migrations.query(
      'SELECT actor_id, action FROM audit_events WHERE resource_id=$1 ORDER BY created_at',
      [id],
    );
    expect(audit).toEqual([
      { actor_id: owner, action: 'product.create' },
      { actor_id: owner, action: 'product.update' },
      { actor_id: owner, action: 'product.delete' },
    ]);
    await api().post(base).set('Authorization', authorization).send(input).expect(201);
  });

  it('isolates reads, updates, deletes and SKU uniqueness by owner', async () => {
    const input = product();
    const own = await api().post(base).set('Authorization', authorization).send(input).expect(201);
    const path = base + '/' + own.body.data.id;
    await api().get(path).set('Authorization', otherAuthorization).expect(404);
    await api()
      .patch(path)
      .set('Authorization', otherAuthorization)
      .send({ stock: 2, row_version: 1 })
      .expect(404);
    await api()
      .delete(path)
      .set('Authorization', otherAuthorization)
      .query({ row_version: 1 })
      .expect(404);
    const list = await api()
      .get(base)
      .set('Authorization', otherAuthorization)
      .query({ q: input.sku })
      .expect(200);
    expect(list.body.data.total).toBe(0);
    await api().post(base).set('Authorization', otherAuthorization).send(input).expect(201);
  });

  it('allows exactly one concurrent create with the same SKU and one update per version', async () => {
    const input = product();
    const create = () => api().post(base).set('Authorization', authorization).send(input);
    const results = await Promise.all([create(), create()]);
    expect(results.map((r) => r.status).sort()).toEqual([201, 409]);
    expect(results.find((r) => r.status === 409)?.body.code).toBe('PRODUCT_SKU_ALREADY_EXISTS');
    const id = results.find((r) => r.status === 201)!.body.data.id;
    const patch = (stock: number) =>
      api()
        .patch(base + '/' + id)
        .set('Authorization', authorization)
        .send({ stock, row_version: 1 });
    const edits = await Promise.all([patch(10), patch(20)]);
    expect(edits.map((r) => r.status).sort()).toEqual([200, 409]);
    expect(edits.find((r) => r.status === 409)?.body.code).toBe('PRODUCT_VERSION_CONFLICT');
    expect(edits.find((r) => r.status === 200)?.body.data.row_version).toBe(2);
  });

  it('maps a PostgreSQL check violation through the global database filter', async () => {
    // This constraint exists only in this run's disposable schema.
    await migrations.query(
      "ALTER TABLE products ADD CONSTRAINT test_reserved_sku CHECK (sku <> 'RESERVED-TEST')",
    );
    try {
      const result = await api()
        .post(base)
        .set('Authorization', authorization)
        .send({ ...product(), sku: 'RESERVED-TEST' })
        .expect(422);
      expect(result.body).toMatchObject({
        success: false,
        statusCode: 422,
        code: 'BUSINESS_CONSTRAINT_VIOLATION',
        message: expect.any(String),
        data: null,
        request_id: result.headers['x-request-id'],
      });
    } finally {
      await migrations.query('ALTER TABLE products DROP CONSTRAINT test_reserved_sku');
    }
  });

  it('reports liveness and database readiness publicly', async () => {
    for (const suffix of ['live', 'ready']) {
      const result = await api()
        .get('/api/v1/health/' + suffix)
        .expect(200);
      expect(result.body).toMatchObject({
        success: true,
        statusCode: 200,
        data: { status: 'ok' },
        request_id: result.headers['x-request-id'],
      });
    }
  });

  it('publishes the five CRUD operations in OpenAPI', async () => {
    const { body } = await api().get('/api/docs-json').expect(200);
    await api().get('/docs-json').expect(200);
    expect(body.components.securitySchemes.machvan_refresh.name).toBe('machvan_refresh');
    expect(Object.keys(body.paths[base]).sort()).toEqual(['get', 'post']);
    expect(Object.keys(body.paths[base + '/{id}']).sort()).toEqual(['delete', 'get', 'patch']);
    const create = body.paths[base].post;
    expect(create.security).toContainEqual({ 'access-token': [] });
    const schema = create.responses['201'].content['application/json'].schema;
    expect(schema.allOf).toContainEqual({ $ref: '#/components/schemas/ApiResponse' });
    expect(schema.allOf[1].properties.data.$ref).toBe('#/components/schemas/ProductResponseDto');
    expect(create.responses['409'].content['application/json'].schema.$ref).toBe(
      '#/components/schemas/ErrorResponseDto',
    );
    expect(body.paths[base + '/{id}'].delete.responses['204'].content).toBeUndefined();
  });
});
