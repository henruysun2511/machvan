import { ApiProperty } from '@nestjs/swagger';

export class RoleDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  code!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty()
  description!: string;

  @ApiProperty()
  is_system!: boolean;

  @ApiProperty()
  is_default!: boolean;

  @ApiProperty()
  is_active!: boolean;

  @ApiProperty()
  version!: number;

  @ApiProperty({ type: [String] })
  permission_ids!: string[];
}
