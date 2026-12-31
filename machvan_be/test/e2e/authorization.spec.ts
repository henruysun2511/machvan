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
import { Permission } from '../../src/common/authorization/authorization';

describe('Database RBAC HTTP API', () => {
  const schema = 'rbac_test_' + randomUUID().replace(/-/g, '');
  const adminId = randomUUID(),
    editorId = randomUUID(),
    delegateId = randomUUID();
  let admin: DataSource, db: DataSource, app: INestApplication;
  let adminToken: string, editorToken: string, delegateToken: string;
  const url = '/api/v1';
  const api = () => request(app.getHttpServer());
  const get = (path: string, token = adminToken) =>
    api()
      .get(url + path)
      .set('Authorization', token);
  const post = (path: string, data: unknown, token = adminToken) =>
    api()
      .post(url + path)
      .set('Authorization', token)
      .send(data as object);
  const put = (path: string, data: unknown, token = adminToken) =>
    api()
      .put(url + path)
      .set('Authorization', token)
      .send(data as object);
  const profile = async (token: string) => (await get('/auth/me', token).expect(200)).body.data;
  const roles = async () =>
    (await get('/roles?page_size=100').expect(200)).body.data.items as {
      id: string;
      code: string;
      version: number;
      permission_ids: string[];
    }[];
  const permissions = async () =>
    (await get('/permissions?page_size=100').expect(200)).body.data.items as {
      id: string;
      code: string;
    }[];
  beforeAll(async () => {
    const connection = new URL(testDatabaseConfig().url);
    admin = await new DataSource({
      type: 'postgres',
      url: connection.href,
      installExtensions: false,
    }).initialize();
    await admin.query(`CREATE SCHEMA "${schema}"`);
    connection.searchParams.set('options', '-c search_path=' + schema);
    process.env.DATABASE_URL = connection.href;
    process.env.JWT_SECRET = randomBytes(48).toString('hex');
    process.env.JWT_ISSUER = 'machvan-test';
    process.env.JWT_AUDIENCE = 'rbac-test';
    db = await new DataSource(databaseOptions()).initialize();
    // Simulate real upgrade with existing users under legacy roles.
    await db.runMigrations();
    await db.undoLastMigration();
    await db.query(
      "INSERT INTO users(id,email,password_hash,role) VALUES ($1,'admin@rbac.test','hash','admin'),($2,'editor@rbac.test','hash','editor'),($3,'delegate@rbac.test','hash','qc')",
      [adminId, editorId, delegateId],
    );
    await db.runMigrations();
    app = await createApp();
    await app.init();
    const jwt = new JwtService(jwtOptions());
    async function token(userId: string) {
      const id = randomUUID();
      await db.query(
        "INSERT INTO auth_sessions(id,user_id,refresh_token_hash,expires_at) VALUES ($1,$2,$3,now()+interval '1 day')",
        [id, userId, randomBytes(32).toString('hex')],
      );
      return 'Bearer ' + jwt.sign({ sub: userId, sid: id });
    }
    adminToken = await token(adminId);
    editorToken = await token(editorId);
    delegateToken = await token(delegateId);
  }, 30000);
  afterAll(async () => {
    await app?.close();
    if (db?.isInitialized) await db.destroy();
    if (admin?.isInitialized) {
      await admin.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);
      await admin.destroy();
    }
  });
  it('backfills legacy users and filters protected APIs with live DB grants', async () => {
    expect((await profile(adminToken)).permissions).toContain(Permission.USER_ASSIGN_ROLES);
    const editor = await profile(editorToken);
    expect(editor.roles[0].code).toBe('editor');
    expect(editor.permissions).toEqual(['products:read', 'products:write']);
    await get('/roles', editorToken)
      .expect(403)
      .expect((r) => expect(r.body.code).toBe('FORBIDDEN_PERMISSION'));
    await get('/products', editorToken).expect(200);
    expect((await get('/users').expect(200)).body.data.items[0].password_hash).toBeUndefined();
  });
  it('uses the shared field-level validation contract for malformed UUID route params', async () => {
    const result = await put('/roles/not-a-uuid/permissions', {
      version: 1,
      permission_ids: [],
    }).expect(400);
    expect(result.body).toMatchObject({
      success: false,
      code: 'VALIDATION_ERROR',
      data: null,
      field_errors: { id: ['Định dạng mã UUID không hợp lệ'] },
    });
  });
  it('supports custom roles, union of grants, revocation without re-login, and version conflicts', async () => {
    const catalog = await permissions();
    const read = catalog.find((p) => p.code === Permission.PRODUCT_READ)!.id;
    const write = catalog.find((p) => p.code === Permission.PRODUCT_WRITE)!.id;
    const custom = (await post('/roles', { code: 'custom-reader', name: 'Reader' }).expect(201))
      .body.data;
    const granted = (
      await put('/roles/' + custom.id + '/permissions', {
        version: custom.version,
        permission_ids: [read],
      }).expect(200)
    ).body.data;
    await put('/roles/' + custom.id + '/permissions', {
      version: custom.version,
      permission_ids: [write],
    }).expect(409);
    const editorRole = (await roles()).find((r) => r.code === 'editor')!;
    const old = await profile(editorToken);
    let assigned = (
      await put('/users/' + editorId + '/roles', {
        version: old.authorization_version,
        role_ids: [editorRole.id, custom.id],
      }).expect(200)
    ).body.data;
    expect((await profile(editorToken)).permissions).toEqual(['products:read', 'products:write']);
    assigned = (
      await put('/users/' + editorId + '/roles', {
        version: assigned.authorization_version,
        role_ids: [custom.id],
      }).expect(200)
    ).body.data;
    await get('/products', editorToken).expect(200);
    await post(
      '/products',
      { sku: 'blocked', name: 'Blocked', price_vnd: '100' },
      editorToken,
    ).expect(403);
    await put('/roles/' + custom.id + '/permissions', {
      version: granted.version,
      permission_ids: [],
    }).expect(200);
    expect((await profile(editorToken)).permissions).toEqual([]);
    await get('/products', editorToken).expect(403);
    await put('/users/' + editorId + '/roles', {
      version: assigned.authorization_version,
      role_ids: [editorRole.id],
    }).expect(409);
    const live = await profile(editorToken);
    await put('/users/' + editorId + '/roles', {
      version: live.authorization_version,
      role_ids: [editorRole.id],
    }).expect(200);
    await get('/products', editorToken).expect(200);
  });
  it('creates, updates, disables and deletes an unused role with standard response semantics', async () => {
    const role = (await post('/roles', { code: 'unused-role', name: 'Unused' }).expect(201)).body
      .data;
    await post('/roles', { code: 'unused-role', name: 'Duplicate' }).expect(409);
    const changed = (
      await api()
        .patch(url + '/roles/' + role.id)
        .set('Authorization', adminToken)
        .send({ version: role.version, name: 'Renamed', description: 'Test', is_active: false })
        .expect(200)
    ).body.data;
    expect(changed).toMatchObject({
      id: role.id,
      version: role.version + 1,
      is_active: false,
      name: 'Renamed',
    });
    await api()
      .delete(url + '/roles/' + role.id)
      .set('Authorization', adminToken)
      .send({ version: role.version })
      .expect(409);
    const deleted = await api()
      .delete(url + '/roles/' + role.id)
      .set('Authorization', adminToken)
      .send({ version: changed.version })
      .expect(204);
    expect(deleted.text).toBe('');
    expect((await roles()).some((r) => r.id === role.id)).toBe(false);
  });
  it('blocks escalation and last-manager removal; audits committed changes', async () => {
    const catalog = await permissions();
    const existing = await roles();
    const adminRole = existing.find((r) => r.code === 'admin')!;
    const editorRole = existing.find((r) => r.code === 'editor')!;
    const limited = (await post('/roles', { code: 'delegate', name: 'Delegate' }).expect(201)).body
      .data;
    const permitted = catalog
      .filter((p) =>
        [Permission.ROLE_ASSIGN_PERMISSIONS, Permission.USER_ASSIGN_ROLES].includes(
          p.code as Permission,
        ),
      )
      .map((p) => p.id);
    const limitedGranted = (
      await put('/roles/' + limited.id + '/permissions', {
        version: limited.version,
        permission_ids: permitted,
      }).expect(200)
    ).body.data;
    await put('/users/' + delegateId + '/roles', {
      version: (await profile(delegateToken)).authorization_version,
      role_ids: [limited.id],
    }).expect(200);
    await put(
      '/users/' + delegateId + '/roles',
      { version: (await profile(delegateToken)).authorization_version, role_ids: [adminRole.id] },
      delegateToken,
    ).expect(403);
    await put(
      '/roles/' + limited.id + '/permissions',
      { version: limitedGranted.version, permission_ids: catalog.map((p) => p.id) },
      delegateToken,
    ).expect(403);
    await put('/roles/' + editorRole.id + '/permissions', {
      version: editorRole.version,
      permission_ids: permitted,
    }).expect(409);
    await put('/users/' + adminId + '/roles', {
      version: (await profile(adminToken)).authorization_version,
      role_ids: [],
    })
      .expect(409)
      .expect((r) => expect(r.body.code).toBe('LAST_MANAGER'));
    expect((await profile(adminToken)).permissions).toContain(Permission.USER_ASSIGN_ROLES);
    expect(
      (await db.query("SELECT details FROM audit_events WHERE action='role.permissions'")).length,
    ).toBeGreaterThan(0);
  });
});
