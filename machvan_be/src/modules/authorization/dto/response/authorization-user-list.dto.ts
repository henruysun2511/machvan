import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponse } from '../../../../common/response/paginated-response';
import { RbacUserDto } from './authorization-user-response.dto';

export class UsersPageDto extends PaginatedResponse<RbacUserDto> {
  @ApiProperty({ type: [RbacUserDto] })
  declare items: RbacUserDto[];
}
