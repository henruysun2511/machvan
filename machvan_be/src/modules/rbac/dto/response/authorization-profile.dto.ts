import { ApiProperty } from '@nestjs/swagger';

export class AssignedRoleDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  code!: string;

  @ApiProperty()
  name!: string;
}
export class AuthorizationProfileDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'email' })
  email!: string;

  @ApiProperty({ type: String, nullable: true, deprecated: true })
  role!: string | null;

  @ApiProperty({ type: [AssignedRoleDto] })
  roles!: AssignedRoleDto[];

  @ApiProperty({ type: [String] })
  permissions!: string[];

  @ApiProperty()
  authorization_version!: number;
}
