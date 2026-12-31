import { Injectable, HttpStatus } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { Permission } from '../../../common/authorization/authorization';
import { recordAudit } from '../../../common/audit/audit';
import { AppError } from '../../../common/errors/app.error';
import { permissionDenied } from '../../../common/guards/authorization.guard';
import {
  AssignPermissionsDto,
  AssignRolesDto,
  CreateRoleDto,
  RoleDto,
  RoleQueryDto,
  UpdateRoleDto,
} from '../dto/rbac.dto';
import { RbacRepository, lockRbac } from '../repositories/rbac.repository';
import { AuthorizationRepository } from '../repositories/authorization.repository';

const fail = (code: string, message: string, statusCode = HttpStatus.CONFLICT) =>
  new AppError({ code, message, statusCode });
@Injectable()
export class RbacService {
  constructor(
    private readonly source: DataSource,
    private readonly repo: RbacRepository,
    private readonly auth: AuthorizationRepository,
  ) {}
  roles(q: RoleQueryDto) {
    return this.repo.roles(q);
  }
  permissions(q: RoleQueryDto) {
    return this.repo.permissions(q);
  }
  users(q: RoleQueryDto) {
    return this.repo.users(q);
  }
  private async mutate<T>(
    actor: string,
    permission: Permission,
    action: (m: EntityManager, granted: string[]) => Promise<T>,
  ): Promise<T> {
    return this.source.transaction(async (m) => {
      await lockRbac(m);
      const profile = await this.auth.profile(actor, m);
      if (!profile?.permissions.includes(permission)) throw permissionDenied();
      const before = await this.repo.managerCount(m);
      const result = await action(m, profile.permissions);
      if (before > 0 && (await this.repo.managerCount(m)) === 0)
        throw fail('LAST_MANAGER', 'Không thể loại bỏ tài khoản quản trị quyền cuối cùng');
      return result;
    });
  }
  private async role(id: string, m: EntityManager, version: number): Promise<RoleDto> {
    const role = await this.repo.role(id, m);
    if (!role) throw fail('ROLE_NOT_FOUND', 'Vai trò không tồn tại', HttpStatus.NOT_FOUND);
    if (role.version !== version)
      throw fail('CONCURRENT_MODIFICATION', 'Vai trò đã thay đổi, vui lòng tải lại');
    return role;
  }
  private assertGranted(required: string[], granted: string[]) {
    if (!required.every((p) => granted.includes(p))) throw permissionDenied();
  }
  create(actor: string, dto: CreateRoleDto) {
    return this.mutate(actor, Permission.ROLE_WRITE, async (m) => {
      const id = await this.repo.createRole(dto, m);
      await recordAudit(m, {
        actor_id: actor,
        action: 'role.create',
        resource_type: 'role',
        resource_id: id,
        details: { code: dto.code },
      });
      return this.repo.role(id, m);
    });
  }
  update(actor: string, id: string, dto: UpdateRoleDto) {
    return this.mutate(actor, Permission.ROLE_WRITE, async (m, granted) => {
      const role = await this.role(id, m, dto.version);
      this.assertGranted(await this.repo.roleCodes([id], m), granted);
      if ((role.is_system || role.is_default) && !dto.is_active)
        throw fail('PROTECTED_ROLE', 'Không thể vô hiệu hóa vai trò hệ thống/mặc định');
      await this.repo.updateRole(id, dto, m);
      await recordAudit(m, {
        actor_id: actor,
        action: 'role.update',
        resource_type: 'role',
        resource_id: id,
        details: {
          before: { name: role.name, is_active: role.is_active },
          after: { name: dto.name.trim(), is_active: dto.is_active },
        },
      });
      return this.repo.role(id, m);
    });
  }
  remove(actor: string, id: string, version: number) {
    return this.mutate(actor, Permission.ROLE_DELETE, async (m, granted) => {
      const role = await this.role(id, m, version);
      this.assertGranted(await this.repo.roleCodes([id], m), granted);
      if (role.is_system || role.is_default || (await this.repo.roleInUse(id, m)))
        throw fail(
          'PROTECTED_ROLE',
          'Không thể xóa vai trò hệ thống, mặc định hoặc đang được sử dụng',
        );
      await this.repo.deleteRole(id, m);
      await recordAudit(m, {
        actor_id: actor,
        action: 'role.delete',
        resource_type: 'role',
        resource_id: id,
        details: { code: role.code },
      });
    });
  }
  assignPermissions(actor: string, id: string, dto: AssignPermissionsDto) {
    return this.mutate(actor, Permission.ROLE_ASSIGN_PERMISSIONS, async (m, granted) => {
      const role = await this.role(id, m, dto.version);
      const permissions = await this.repo.permissionRows(dto.permission_ids, m);
      if (permissions.length !== dto.permission_ids.length)
        throw fail('INVALID_REFERENCE', 'Quyền không tồn tại', HttpStatus.BAD_REQUEST);
      this.assertGranted(
        [...(await this.repo.roleCodes([id], m)), ...permissions.map((p) => p.code)],
        granted,
      );
      if (role.is_default && permissions.some((p) => p.is_privileged))
        throw fail('PROTECTED_ROLE', 'Không cấp quyền quản trị cho vai trò mặc định');
      await this.repo.replacePermissions(id, dto.permission_ids, m);
      await recordAudit(m, {
        actor_id: actor,
        action: 'role.permissions',
        resource_type: 'role',
        resource_id: id,
        details: { before: role.permission_ids, after: dto.permission_ids },
      });
      return this.repo.role(id, m);
    });
  }
  assignRoles(actor: string, id: string, dto: AssignRolesDto) {
    return this.mutate(actor, Permission.USER_ASSIGN_ROLES, async (m, granted) => {
      const user = await this.repo.user(id, m);
      if (!user) throw fail('USER_NOT_FOUND', 'Tài khoản không tồn tại', HttpStatus.NOT_FOUND);
      if (user.authorization_version !== dto.version)
        throw fail('CONCURRENT_MODIFICATION', 'Tài khoản đã thay đổi, vui lòng tải lại');
      const roles = await this.repo.rolesByIds(dto.role_ids, m);
      if (
        roles.length !== dto.role_ids.length ||
        roles.some((r) => !r.is_active && !user.role_ids.includes(r.id))
      )
        throw fail(
          'INVALID_REFERENCE',
          'Vai trò không tồn tại hoặc đã vô hiệu hóa',
          HttpStatus.BAD_REQUEST,
        );
      this.assertGranted(
        await this.repo.roleCodes([...user.role_ids, ...dto.role_ids], m),
        granted,
      );
      await this.repo.replaceUserRoles(id, dto.role_ids, m);
      await recordAudit(m, {
        actor_id: actor,
        action: 'user.roles',
        resource_type: 'user_roles',
        resource_id: id,
        details: { before: user.role_ids, after: dto.role_ids },
      });
      return this.repo.user(id, m);
    });
  }
}
