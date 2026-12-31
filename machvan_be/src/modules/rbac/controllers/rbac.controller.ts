import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Header,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Permission } from '../../../common/authorization/authorization';
import { RequirePermissions } from '../../../common/decorators/authorization.decorator';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import {
  AssignPermissionsDto,
  AssignRolesDto,
  CreateRoleDto,
  PermissionsPageDto,
  RbacUserDto,
  RoleDto,
  RoleQueryDto,
  RolesPageDto,
  UpdateRoleDto,
  UsersPageDto,
  VersionDto,
} from '../dto/rbac.dto';
import { RbacService } from '../services/rbac.service';

@ApiTags('RBAC')
@Controller()
export class RbacController {
  constructor(private readonly rbac: RbacService) {}
  @Get('roles')
  @Header('Cache-Control', 'no-store')
  @RequirePermissions(Permission.ROLE_READ)
  @SwaggerDoc({
    summary: 'Danh sách vai trò',
    responseType: RolesPageDto,
    bearerAuth: true,
    errors: [400, 401, 403],
  })
  roles(@Query() q: RoleQueryDto) {
    return this.rbac.roles(q);
  }
  @Post('roles')
  @RequirePermissions(Permission.ROLE_WRITE)
  @SwaggerDoc({
    summary: 'Tạo vai trò',
    bodyType: CreateRoleDto,
    responseType: RoleDto,
    status: 201,
    bearerAuth: true,
    errors: [400, 401, 403, 409],
  })
  create(@CurrentUser('id') actor: string, @Body() dto: CreateRoleDto) {
    return this.rbac.create(actor, dto);
  }
  @Patch('roles/:id')
  @RequirePermissions(Permission.ROLE_WRITE)
  @SwaggerDoc({
    summary: 'Sửa vai trò',
    bodyType: UpdateRoleDto,
    responseType: RoleDto,
    bearerAuth: true,
    errors: [400, 401, 403, 404, 409],
  })
  update(
    @CurrentUser('id') actor: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRoleDto,
  ) {
    return this.rbac.update(actor, id, dto);
  }
  @Delete('roles/:id')
  @HttpCode(204)
  @RequirePermissions(Permission.ROLE_DELETE)
  @SwaggerDoc({
    summary: 'Xóa vai trò',
    bodyType: VersionDto,
    status: 204,
    bearerAuth: true,
    errors: [400, 401, 403, 404, 409],
  })
  remove(
    @CurrentUser('id') actor: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: VersionDto,
  ) {
    return this.rbac.remove(actor, id, dto.version);
  }
  @Put('roles/:id/permissions')
  @RequirePermissions(Permission.ROLE_ASSIGN_PERMISSIONS)
  @SwaggerDoc({
    summary: 'Cập nhật tập quyền của vai trò',
    bodyType: AssignPermissionsDto,
    responseType: RoleDto,
    bearerAuth: true,
    errors: [400, 401, 403, 404, 409],
  })
  assignPermissions(
    @CurrentUser('id') actor: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AssignPermissionsDto,
  ) {
    return this.rbac.assignPermissions(actor, id, dto);
  }
  @Get('permissions')
  @Header('Cache-Control', 'no-store')
  @RequirePermissions(Permission.PERMISSION_READ)
  @SwaggerDoc({
    summary: 'Danh mục quyền',
    responseType: PermissionsPageDto,
    bearerAuth: true,
    errors: [400, 401, 403],
  })
  permissions(@Query() q: RoleQueryDto) {
    return this.rbac.permissions(q);
  }
  @Get('users')
  @Header('Cache-Control', 'no-store')
  @RequirePermissions(Permission.USER_READ)
  @SwaggerDoc({
    summary: 'Danh sách tài khoản',
    responseType: UsersPageDto,
    bearerAuth: true,
    errors: [400, 401, 403],
  })
  users(@Query() q: RoleQueryDto) {
    return this.rbac.users(q);
  }
  @Put('users/:id/roles')
  @RequirePermissions(Permission.USER_ASSIGN_ROLES)
  @SwaggerDoc({
    summary: 'Cập nhật tập vai trò của tài khoản',
    bodyType: AssignRolesDto,
    responseType: RbacUserDto,
    bearerAuth: true,
    errors: [400, 401, 403, 404, 409],
  })
  assignRoles(
    @CurrentUser('id') actor: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AssignRolesDto,
  ) {
    return this.rbac.assignRoles(actor, id, dto);
  }
}
