import { Injectable } from '@nestjs/common';
import { PaginatedResponse } from '../../../common/response/paginated-response';
import type { RoleDto } from '../dto/response/role-response.dto';
import type { PermissionDto } from '../dto/response/permission-response.dto';
import type { RbacUserDto } from '../dto/response/authorization-user-response.dto';
import type { AuthorizationProfileDto } from '../dto/response/authorization-profile.dto';
import type {
  AuthorizationProfileRecord,
  RoleRecord,
  RbacUserRecord,
  RbacPage,
} from '../types/authorization-record.types';
import type { PermissionEntity } from '../entities/permission.entity';

@Injectable()
export class AuthorizationMapper {
  toProfile(profile: AuthorizationProfileRecord): AuthorizationProfileDto {
    return {
      id: profile.id,
      email: profile.email,
      authorization_version: profile.authorization_version,
      roles: profile.roles.map(({ id, code, name }) => ({ id, code, name })),
      permissions: profile.permissions,
      role: profile.roles[0]?.code ?? null,
    };
  }

  toRole(role: RoleRecord): RoleDto {
    return {
      id: role.id,
      code: role.code,
      name: role.name,
      description: role.description,
      is_system: role.is_system,
      is_default: role.is_default,
      is_active: role.is_active,
      version: role.version,
      permission_ids: role.permission_ids,
    };
  }
  toPermission(p: PermissionEntity): PermissionDto {
    return {
      id: p.id,
      code: p.code,
      module: p.module,
      name: p.name,
      is_privileged: p.is_privileged,
    };
  }
  toUser(user: RbacUserRecord): RbacUserDto {
    return {
      id: user.id,
      email: user.email,
      is_active: user.is_active,
      authorization_version: user.authorization_version,
      role_ids: user.role_ids,
    };
  }
  toRoles(page: RbacPage<RoleRecord>) {
    return PaginatedResponse.of(
      page.items.map((r) => this.toRole(r)),
      page.total,
      page.page,
      page.pageSize,
    );
  }
  toPermissions(page: RbacPage<PermissionEntity>) {
    return PaginatedResponse.of(
      page.items.map((p) => this.toPermission(p)),
      page.total,
      page.page,
      page.pageSize,
    );
  }
  toUsers(page: RbacPage<RbacUserRecord>) {
    return PaginatedResponse.of(
      page.items.map((u) => this.toUser(u)),
      page.total,
      page.page,
      page.pageSize,
    );
  }
}
