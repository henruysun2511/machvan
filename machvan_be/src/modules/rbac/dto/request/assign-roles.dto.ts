import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ArrayUnique, ArrayMaxSize, IsUUID } from 'class-validator';
import { VersionDto } from './role-version.dto';

export class AssignRolesDto extends VersionDto {
  @ApiProperty({ type: [String] })
  @IsArray()
  @ArrayUnique()
  @ArrayMaxSize(100)
  @IsUUID('4', { each: true })
  role_ids!: string[];
}
