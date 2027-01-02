import { Body, Controller, Get, Header, Param, Put, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Permission } from '../../../common/authorization/authorization';
import { RequirePermissions } from '../../../common/decorators/authorization.decorator';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { ResponseMessage } from '../../../common/decorators/response-message.decorator';
import { UuidParamPipe } from '../../../common/pipes/uuid-param.pipe';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { AssignRolesDto } from '../../authorization/dto/request/assign-roles.dto';
import { RoleQueryDto } from '../../authorization/dto/request/role-query.dto';
import { UsersPageDto } from '../../authorization/dto/response/authorization-user-list.dto';
import { RbacUserDto } from '../../authorization/dto/response/authorization-user-response.dto';
import { UsersService } from '../services/users.service';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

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
  list(@Query() q: RoleQueryDto) {
    return this.users.list(q);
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
    return this.users.assignRoles(actor, id, dto);
  }
}
