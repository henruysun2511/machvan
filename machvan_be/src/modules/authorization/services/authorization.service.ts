import { Injectable } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { Permission } from '../../../common/authorization/authorization';
import { recordAudit } from '../../../common/audit/audit';
import { PermissionDeniedException } from '../../../common/errors/permission-denied.exception';
import { AssignPermissionsDto } from '../dto/request/assign-permissions.dto';
import { AssignRolesDto } from '../dto/request/assign-roles.dto';
import { CreateRoleDto } from '../dto/request/create-role.dto';
import { RoleRecord } from '../types/authorization-record.types';
import { AuthorizationMapper } from '../mapper/authorization.mapper';
import {
  RoleNotFoundException,
  RbacUserNotFoundException,
  RbacVersionConflictException,
  ProtectedRoleException,
  InvalidRbacReferenceException,
  LastManagerException,
} from '../exceptions/authorization.exception';
import { RoleQueryDto } from '../dto/request/role-query.dto';
import { UpdateRoleDto } from '../dto/request/update-role.dto';
import {
  AuthorizationAdminRepository,
  lockRbac,
} from '../repositories/authorization-admin.repository';
import { AuthorizationProfileService } from './authorization-profile.service';

@Injectable()
export class AuthorizationService {
  constructor(
    private readonly source: DataSource,
    private readonly repo: AuthorizationAdminRepository,
    private readonly auth: AuthorizationProfileService,
    private readonly mapper: AuthorizationMapper,
  ) {}
  async roles(q: RoleQueryDto) {
    return this.mapper.toRoles(await this.repo.roles(q));
  }
  async permissions(q: RoleQueryDto) {
    return this.mapper.toPermissions(await this.repo.permissions(q));
  }
  async users(q: RoleQueryDto) {
    return this.mapper.toUsers(await this.repo.users(q));
  }
  private async mutate<T>(
    actor: string,
    permission: Permission,
    action: (m: EntityManager, granted: string[]) => Promise<T>,
  ): Promise<T> {
    return this.source.transaction(async (m) => {
      await lockRbac(m);
      const profile = await this.auth.profile(actor, m);
      if (!profile?.permissions.includes(permission)) throw new PermissionDeniedException();
      const before = await this.repo.managerCount(m);
      const result = await action(m, profile.permissions);
      if (before > 0 && (await this.repo.managerCount(m)) === 0) throw new LastManagerException();
      return result;
    });
  }
  private async role(id: string, m: EntityManager, version: number): Promise<RoleRecord> {
    const role = await this.repo.role(id, m);
    if (!role) throw new RoleNotFoundException();
    if (role.version !== version) throw new RbacVersionConflictException('Vai trò');
    return role;
  }
  private assertGranted(required: string[], granted: string[]) {
    if (!required.every((p) => granted.includes(p))) throw new PermissionDeniedException();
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
      const updated = await this.repo.role(id, m);
      if (!updated) throw new RoleNotFoundException();
      return this.mapper.toRole(updated);
    });
  }
  update(actor: string, id: string, dto: UpdateRoleDto) {
    return this.mutate(actor, Permission.ROLE_WRITE, async (m, granted) => {
      const role = await this.role(id, m, dto.version);
      this.assertGranted(await this.repo.roleCodes([id], m), granted);
      if ((role.is_system || role.is_default) && !dto.is_active)
        throw new ProtectedRoleException('Không thể vô hiệu hóa vai trò hệ thống/mặc định');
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
      const updated = await this.repo.role(id, m);
      if (!updated) throw new RoleNotFoundException();
      return this.mapper.toRole(updated);
    });
  }
  remove(actor: string, id: string, version: number) {
    return this.mutate(actor, Permission.ROLE_DELETE, async (m, granted) => {
      const role = await this.role(id, m, version);
      this.assertGranted(await this.repo.roleCodes([id], m), granted);
      if (role.is_system || role.is_default || (await this.repo.roleInUse(id, m)))
        throw new ProtectedRoleException(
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
        throw new InvalidRbacReferenceException('Quyền không tồn tại');
      this.assertGranted(
        [...(await this.repo.roleCodes([id], m)), ...permissions.map((p) => p.code)],
        granted,
      );
      if (role.is_default && permissions.some((p) => p.is_privileged))
        throw new ProtectedRoleException('Không cấp quyền quản trị cho vai trò mặc định');
      await this.repo.replacePermissions(id, dto.permission_ids, m);
      await recordAudit(m, {
        actor_id: actor,
        action: 'role.permissions',
        resource_type: 'role',
        resource_id: id,
        details: { before: role.permission_ids, after: dto.permission_ids },
      });
      const updated = await this.repo.role(id, m);
      if (!updated) throw new RoleNotFoundException();
      return this.mapper.toRole(updated);
    });
  }
  assignRoles(actor: string, id: string, dto: AssignRolesDto) {
    return this.mutate(actor, Permission.USER_ASSIGN_ROLES, async (m, granted) => {
      const user = await this.repo.user(id, m);
      if (!user) throw new RbacUserNotFoundException();
      if (user.authorization_version !== dto.version)
        throw new RbacVersionConflictException('Tài khoản');
      const roles = await this.repo.rolesByIds(dto.role_ids, m);
      if (
        roles.length !== dto.role_ids.length ||
        roles.some((r) => !r.is_active && !user.role_ids.includes(r.id))
      )
        throw new InvalidRbacReferenceException('Vai trò không tồn tại hoặc đã vô hiệu hóa');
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
      const updated = await this.repo.user(id, m);
      if (!updated) throw new RbacUserNotFoundException();
      return this.mapper.toUser(updated);
    });
  }
}
