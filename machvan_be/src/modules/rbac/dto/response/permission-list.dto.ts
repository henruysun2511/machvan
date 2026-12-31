import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponse } from '../../../../common/response/paginated-response';
import { PermissionDto } from './permission-response.dto';

export class PermissionsPageDto extends PaginatedResponse<PermissionDto> {
  @ApiProperty({ type: [PermissionDto] })
  declare items: PermissionDto[];
}
