import { ApiProperty } from '@nestjs/swagger';

export class RbacUserDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  email!: string;

  @ApiProperty()
  is_active!: boolean;

  @ApiProperty()
  authorization_version!: number;

  @ApiProperty({ type: [String] })
  role_ids!: string[];
}
