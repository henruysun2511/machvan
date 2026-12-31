import { UuidParamPipe } from '../../../common/pipes/uuid-param.pipe';
import { Body, Controller, Get, Header, Param, Put, Query } from '@nestjs/common';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { AssignRolesDto } from '../dto/request/assign-roles.dto';
import { RbacUserDto } from '../dto/response/authorization-user-response.dto';
import { UsersPageDto } from '../dto/response/authorization-user-list.dto';
import { ApiTags } from '@nestjs/swagger';
import { Permission } from '../../../common/authorization/authorization';
import { RequirePermissions } from '../../../common/decorators/authorization.decorator';
import { ResponseMessage } from '../../../common/decorators/response-message.decorator';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { RoleQueryDto } from '../dto/request/role-query.dto';
import { AuthorizationService } from '../services/authorization.service';

@ApiTags('Authorization')
@Controller('users')
export class AuthorizationUsersController {
  constructor(private readonly authorization: AuthorizationService) {}
  @Get()
  @Header('Cache-Control', 'no-store')
  @RequirePermissions(Permission.USER_READ)
  @ResponseMessage('Lấy danh sách tài khoản thành công')
  @SwaggerDoc({
    summary: 'Danh sách tài khoản',
    responseType: UsersPageDto,
    bearerAuth: true,
    errors: [400, 401, 403],
  })
  users(@Query() q: RoleQueryDto) {
    return this.authorization.users(q);
  }
  @Put(':id/roles')
  @RequirePermissions(Permission.USER_ASSIGN_ROLES)
  @ResponseMessage('Cập nhật vai trò tài khoản thành công')
  @SwaggerDoc({
    summary: 'Cập nhật tập vai trò của tài khoản',
    bodyType: AssignRolesDto,
    responseType: RbacUserDto,
    bearerAuth: true,
    errors: [400, 401, 403, 404, 409],
  })
  assignRoles(
    @CurrentUser('id') actor: string,
    @Param('id', new UuidParamPipe()) id: string,
    @Body() dto: AssignRolesDto,
  ) {
    return this.authorization.assignRoles(actor, id, dto);
  }
}
