import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponse } from '../../../../common/response/paginated-response';
import { RoleDto } from './role-response.dto';

export class RolesPageDto extends PaginatedResponse<RoleDto> {
  @ApiProperty({ type: [RoleDto] })
  declare items: RoleDto[];
}
