import 'reflect-metadata';
import { isUUID } from 'class-validator';
import source from '../src/infrastructure/database/data-source';
import { MANAGEMENT_PERMISSIONS } from '../src/common/authorization/authorization';
import { recordAudit } from '../src/common/audit/audit';
import {
  AuthorizationAdminRepository,
  lockRbac,
} from '../src/modules/authorization/repositories/authorization-admin.repository';

async function main() {
  const [id, code] = process.argv.slice(2);
  if (!id || !isUUID(id) || !code)
    throw new Error('Usage: npm run rbac:bootstrap-admin -- <user-uuid> <role-code>');
  await source.initialize();
  try {
    const repo = new AuthorizationAdminRepository(source);
    await source.transaction(async (m) => {
      await lockRbac(m);
      if (await repo.managerCount(m)) throw new Error('Đã tồn tại tài khoản có đủ quyền quản trị');
      const user = await repo.user(id, m);
      const [role] = await m.query('SELECT id FROM roles WHERE code=$1 AND is_active', [code]);
      if (!user?.is_active || !role) throw new Error('Tài khoản hoặc vai trò không hoạt động');
      const grants = await repo.roleCodes([role.id], m);
      if (!MANAGEMENT_PERMISSIONS.every((p) => grants.includes(p)))
        throw new Error('Vai trò không có đủ quyền quản trị');
      await m.query(
        'INSERT INTO user_roles(user_id,role_id) VALUES ($1,$2) ON CONFLICT DO NOTHING',
        [id, role.id],
      );
      await m.query('UPDATE users SET authorization_version=authorization_version+1 WHERE id=$1', [
        id,
      ]);
      await recordAudit(m, {
        actor_id: id,
        action: 'rbac.bootstrap',
        resource_type: 'user_roles',
        resource_id: id,
        details: { source: 'trusted-cli', role_id: role.id },
      });
    });
    console.log('Đã khôi phục quyền quản trị cho', id);
  } finally {
    await source.destroy();
  }
}
void main().catch((err: Error) => {
  console.error(err.message);
  process.exitCode = 1;
});
