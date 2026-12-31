import { Controller, Get, Header, Query } from '@nestjs/common';
import { PermissionsPageDto } from '../dto/response/permission-list.dto';
import { ApiTags } from '@nestjs/swagger';
import { Permission } from '../../../common/authorization/authorization';
import { RequirePermissions } from '../../../common/decorators/authorization.decorator';
import { ResponseMessage } from '../../../common/decorators/response-message.decorator';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { RoleQueryDto } from '../dto/request/role-query.dto';
import { RbacService } from '../services/rbac.service';

@ApiTags('RBAC')
@Controller('permissions')
export class PermissionsController {
  constructor(private readonly rbac: RbacService) {}
  @Get()
  @Header('Cache-Control', 'no-store')
  @RequirePermissions(Permission.PERMISSION_READ)
  @ResponseMessage('Lấy danh mục quyền thành công')
  @SwaggerDoc({
    summary: 'Danh mục quyền',
    responseType: PermissionsPageDto,
    bearerAuth: true,
    errors: [400, 401, 403],
  })
  permissions(@Query() q: RoleQueryDto) {
    return this.rbac.permissions(q);
  }
}
