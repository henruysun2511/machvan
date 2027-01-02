import { UuidParamPipe } from '../../../common/pipes/uuid-param.pipe';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Header,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { CreateRoleDto } from '../dto/request/create-role.dto';
import { UpdateRoleDto } from '../dto/request/update-role.dto';
import { AssignPermissionsDto } from '../dto/request/assign-permissions.dto';
import { VersionDto } from '../dto/request/role-version.dto';
import { RoleDto } from '../dto/response/role-response.dto';
import { RolesPageDto } from '../dto/response/role-list.dto';
import { ApiTags } from '@nestjs/swagger';
import { Permission } from '../../../common/authorization/authorization';
import { RequirePermissions } from '../../../common/decorators/authorization.decorator';
import { ResponseMessage } from '../../../common/decorators/response-message.decorator';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { RoleQueryDto } from '../dto/request/role-query.dto';
import { AuthorizationService } from '../services/authorization.service';

@ApiTags('Authorization')
@Controller('roles')
export class RolesController {
  constructor(private readonly authorization: AuthorizationService) {}
  @Get()
  @Header('Cache-Control', 'no-store')
  @RequirePermissions(Permission.ROLE_READ)
  @ResponseMessage('Lấy danh sách vai trò thành công')
  @SwaggerDoc({
    summary: 'Danh sách vai trò',
    responseType: RolesPageDto,
    bearerAuth: true,
    errors: [400, 401, 403],
  })
  roles(@Query() q: RoleQueryDto) {
    return this.authorization.roles(q);
  }
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @RequirePermissions(Permission.ROLE_WRITE)
  @ResponseMessage('Tạo vai trò thành công')
  @SwaggerDoc({
    summary: 'Tạo vai trò',
    bodyType: CreateRoleDto,
    responseType: RoleDto,
    status: 201,
    bearerAuth: true,
    errors: [400, 401, 403, 409],
  })
  create(@CurrentUser('id') actor: string, @Body() dto: CreateRoleDto) {
    return this.authorization.create(actor, dto);
  }

  @Patch(':id')
  @RequirePermissions(Permission.ROLE_WRITE)
  @ResponseMessage('Cập nhật vai trò thành công')
  @SwaggerDoc({
    summary: 'Sửa vai trò',
    bodyType: UpdateRoleDto,
    responseType: RoleDto,
    bearerAuth: true,
    errors: [400, 401, 403, 404, 409],
  })
  update(
    @CurrentUser('id') actor: string,
    @Param('id', new UuidParamPipe()) id: string,
    @Body() dto: UpdateRoleDto,
  ) {
    return this.authorization.update(actor, id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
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
    @Param('id', new UuidParamPipe()) id: string,
    @Body() dto: VersionDto,
  ) {
    return this.authorization.remove(actor, id, dto.version);
  }

  @Put(':id/permissions')
  @RequirePermissions(Permission.ROLE_ASSIGN_PERMISSIONS)
  @ResponseMessage('Cập nhật quyền thành công')
  @SwaggerDoc({
    summary: 'Cập nhật tập quyền của vai trò',
    bodyType: AssignPermissionsDto,
    responseType: RoleDto,
    bearerAuth: true,
    errors: [400, 401, 403, 404, 409],
  })
  assignPermissions(
    @CurrentUser('id') actor: string,
    @Param('id', new UuidParamPipe()) id: string,
    @Body() dto: AssignPermissionsDto,
  ) {
    return this.authorization.assignPermissions(actor, id, dto);
  }
}
