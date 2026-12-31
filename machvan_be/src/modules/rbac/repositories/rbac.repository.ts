import { Injectable } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { PaginatedResponse } from '../../../common/response/paginated-response';
import { MANAGEMENT_PERMISSIONS } from '../../../common/authorization/authorization';
import {
  RoleDto,
  PermissionDto,
  RbacUserDto,
  RoleQueryDto,
  CreateRoleDto,
  UpdateRoleDto,
} from '../dto/rbac.dto';

const roleSelect = `SELECT r.*, ARRAY(SELECT permission_id FROM role_permissions WHERE role_id=r.id ORDER BY permission_id) AS permission_ids FROM roles r`;
const userSelect = `SELECT u.id,u.email,u.is_active,u.authorization_version, ARRAY(SELECT role_id FROM user_roles WHERE user_id=u.id ORDER BY role_id) AS role_ids FROM users u`;
export async function lockRbac(manager: EntityManager) {
  await manager.query('SELECT pg_advisory_xact_lock(1798000000003::bigint)');
}
@Injectable()
export class RbacRepository {
  constructor(private readonly source: DataSource) {}
  private async page<T>(select: string, where: string, order: string, q: RoleQueryDto) {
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
      return PaginatedResponse.of(items, count, q.page, q.page_size);
    });
  }
  roles(q: RoleQueryDto) {
    return this.page<RoleDto>(roleSelect, 'r.code ILIKE $1 OR r.name ILIKE $1', 'r.code', q);
  }
  permissions(q: RoleQueryDto) {
    return this.page<PermissionDto>(
      'SELECT * FROM permissions',
      'code ILIKE $1 OR name ILIKE $1',
      'module,code',
      q,
    );
  }
  users(q: RoleQueryDto) {
    return this.page<RbacUserDto>(userSelect, 'u.email ILIKE $1', 'u.email,u.id', q);
  }
  async role(id: string, m: EntityManager): Promise<RoleDto | undefined> {
    return (await m.query(roleSelect + ' WHERE r.id=$1', [id]))[0];
  }
  async user(id: string, m: EntityManager): Promise<RbacUserDto | undefined> {
    return (await m.query(userSelect + ' WHERE u.id=$1', [id]))[0];
  }
  async permissionRows(ids: string[], m: EntityManager): Promise<PermissionDto[]> {
    return m.query('SELECT * FROM permissions WHERE id=ANY($1::uuid[])', [ids]);
  }
  async roleCodes(ids: string[], m: EntityManager): Promise<string[]> {
    const rows = (await m.query(
      'SELECT DISTINCT p.code FROM role_permissions rp JOIN permissions p ON p.id=rp.permission_id WHERE rp.role_id=ANY($1::uuid[])',
      [ids],
    )) as { code: string }[];
    return rows.map((r) => r.code);
  }
  async createRole(dto: CreateRoleDto, m: EntityManager): Promise<string> {
    const [row] = await m.query(
      'INSERT INTO roles(code,name,description) VALUES ($1,$2,$3) RETURNING id',
      [dto.code, dto.name.trim(), dto.description?.trim() ?? ''],
    );
    return row.id;
  }
  async updateRole(id: string, dto: UpdateRoleDto, m: EntityManager) {
    await m.query('UPDATE roles SET name=$2,description=$3,is_active=$4 WHERE id=$1', [
      id,
      dto.name.trim(),
      dto.description.trim(),
      dto.is_active,
    ]);
    await this.bumpRole(id, m);
  }
  async roleInUse(id: string, m: EntityManager): Promise<boolean> {
    return (await m.query('SELECT 1 FROM user_roles WHERE role_id=$1 LIMIT 1', [id])).length > 0;
  }
  async deleteRole(id: string, m: EntityManager) {
    await m.query('DELETE FROM roles WHERE id=$1', [id]);
  }
  async replacePermissions(id: string, ids: string[], m: EntityManager) {
    await m.query('DELETE FROM role_permissions WHERE role_id=$1', [id]);
    await m.query(
      'INSERT INTO role_permissions(role_id,permission_id) SELECT $1,unnest($2::uuid[])',
      [id, ids],
    );
    await this.bumpRole(id, m);
  }
  async rolesByIds(ids: string[], m: EntityManager): Promise<{ id: string; is_active: boolean }[]> {
    return m.query('SELECT id,is_active FROM roles WHERE id=ANY($1::uuid[])', [ids]);
  }
  async replaceUserRoles(id: string, ids: string[], m: EntityManager) {
    await m.query('DELETE FROM user_roles WHERE user_id=$1', [id]);
    await m.query('INSERT INTO user_roles(user_id,role_id) SELECT $1,unnest($2::uuid[])', [
      id,
      ids,
    ]);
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
