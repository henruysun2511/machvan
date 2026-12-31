import { Injectable } from '@nestjs/common';
import { DataSource, EntityManager, In } from 'typeorm';
import { Role } from '../entities/role.entity';
import { PermissionEntity } from '../entities/permission.entity';
import { RolePermission } from '../entities/role-permission.entity';
import { UserRole } from '../entities/user-role.entity';
import { RbacPage, RoleRecord, RbacUserRecord } from '../types/authorization-record.types';
import { RBAC_TRANSACTION_LOCK } from '../constants/authorization.constant';
import { MANAGEMENT_PERMISSIONS } from '../../../common/authorization/authorization';
import { RoleQueryDto } from '../dto/request/role-query.dto';
import { CreateRoleDto } from '../dto/request/create-role.dto';
import { UpdateRoleDto } from '../dto/request/update-role.dto';

const roleSelect = `SELECT r.id,r.code,r.name,r.description,r.is_system,r.is_active,r.is_default,r.version, ARRAY(SELECT permission_id FROM role_permissions WHERE role_id=r.id ORDER BY permission_id) AS permission_ids FROM roles r`;
const userSelect = `SELECT u.id,u.email,u.is_active,u.authorization_version, ARRAY(SELECT role_id FROM user_roles WHERE user_id=u.id ORDER BY role_id) AS role_ids FROM users u`;
export async function lockRbac(manager: EntityManager) {
  await manager.query('SELECT pg_advisory_xact_lock($1::bigint)', [RBAC_TRANSACTION_LOCK]);
}
@Injectable()
export class AuthorizationAdminRepository {
  constructor(private readonly source: DataSource) {}
  private async page<T>(
    select: string,
    where: string,
    order: string,
    q: RoleQueryDto,
  ): Promise<RbacPage<T>> {
    return this.source.transaction('REPEATABLE READ', async (m) => {
      const param = ['%' + (q.search ?? '').replace(/[\\%_]/g, '\\$&') + '%'];
      const [{ count }] = await m.query(
        `SELECT count(*)::int AS count FROM (${select} WHERE ${where}) x`,
        param,
      );
      const items = (await m.query(
        `${select} WHERE ${where} ORDER BY ${order} LIMIT $2 OFFSET $3`,
        [...param, q.page_size, q.skip],
      )) as T[];
      return { items, total: count, page: q.page, pageSize: q.page_size };
    });
  }
  roles(q: RoleQueryDto) {
    return this.page<RoleRecord>(roleSelect, 'r.code ILIKE $1 OR r.name ILIKE $1', 'r.code', q);
  }
  permissions(q: RoleQueryDto) {
    return this.page<PermissionEntity>(
      'SELECT id,code,module,name,is_privileged FROM permissions',
      'code ILIKE $1 OR name ILIKE $1',
      'module,code',
      q,
    );
  }
  users(q: RoleQueryDto) {
    return this.page<RbacUserRecord>(userSelect, 'u.email ILIKE $1', 'u.email,u.id', q);
  }
  async role(id: string, m: EntityManager): Promise<RoleRecord | undefined> {
    return (await m.query(roleSelect + ' WHERE r.id=$1', [id]))[0];
  }
  async user(id: string, m: EntityManager): Promise<RbacUserRecord | undefined> {
    return (await m.query(userSelect + ' WHERE u.id=$1', [id]))[0];
  }
  async permissionRows(ids: string[], m: EntityManager): Promise<PermissionEntity[]> {
    return m.getRepository(PermissionEntity).findBy({ id: In(ids) });
  }
  async roleCodes(ids: string[], m: EntityManager): Promise<string[]> {
    const rows = (await m.query(
      'SELECT DISTINCT p.code FROM role_permissions rp JOIN permissions p ON p.id=rp.permission_id WHERE rp.role_id=ANY($1::uuid[])',
      [ids],
    )) as { code: string }[];
    return rows.map((r) => r.code);
  }
  async createRole(dto: CreateRoleDto, m: EntityManager): Promise<string> {
    const result = await m.getRepository(Role).insert({
      code: dto.code,
      name: dto.name.trim(),
      description: dto.description?.trim() ?? '',
    });
    return result.identifiers[0].id as string;
  }
  async updateRole(id: string, dto: UpdateRoleDto, m: EntityManager) {
    await m.getRepository(Role).update(id, {
      name: dto.name.trim(),
      description: dto.description.trim(),
      is_active: dto.is_active,
    });
    await this.bumpRole(id, m);
  }
  async roleInUse(id: string, m: EntityManager): Promise<boolean> {
    return (await m.query('SELECT 1 FROM user_roles WHERE role_id=$1 LIMIT 1', [id])).length > 0;
  }
  async deleteRole(id: string, m: EntityManager) {
    await m.getRepository(Role).delete(id);
  }
  async replacePermissions(id: string, ids: string[], m: EntityManager) {
    const repo = m.getRepository(RolePermission);
    await repo.delete({ role_id: id });
    if (ids.length) await repo.insert(ids.map((permission_id) => ({ role_id: id, permission_id })));
    await this.bumpRole(id, m);
  }
  async rolesByIds(ids: string[], m: EntityManager): Promise<{ id: string; is_active: boolean }[]> {
    return m
      .getRepository(Role)
      .find({ where: { id: In(ids) }, select: { id: true, is_active: true } });
  }
  async replaceUserRoles(id: string, ids: string[], m: EntityManager) {
    const repo = m.getRepository(UserRole);
    await repo.delete({ user_id: id });
    if (ids.length) await repo.insert(ids.map((role_id) => ({ user_id: id, role_id })));
    await m.query('UPDATE users SET authorization_version=authorization_version+1 WHERE id=$1', [
      id,
    ]);
  }
  private async bumpRole(id: string, m: EntityManager) {
    await m.query('UPDATE roles SET version=version+1 WHERE id=$1', [id]);
    await m.query(
      'UPDATE users SET authorization_version=authorization_version+1 WHERE id IN (SELECT user_id FROM user_roles WHERE role_id=$1)',
      [id],
    );
  }
  async managerCount(m: EntityManager): Promise<number> {
    const [row] = await m.query(
      `SELECT count(*)::int AS count FROM (
       SELECT u.id FROM users u JOIN user_roles ur ON ur.user_id=u.id JOIN roles r ON r.id=ur.role_id
       JOIN role_permissions rp ON rp.role_id=r.id JOIN permissions p ON p.id=rp.permission_id
       WHERE u.is_active AND r.is_active AND p.code=ANY($1::varchar[]) GROUP BY u.id
       HAVING count(DISTINCT p.code)=$2
    ) managers`,
      [MANAGEMENT_PERMISSIONS, MANAGEMENT_PERMISSIONS.length],
    );
    return row.count;
  }
}
