import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ArrayUnique, ArrayMaxSize, IsUUID } from 'class-validator';
import { VersionDto } from './role-version.dto';

export class AssignPermissionsDto extends VersionDto {
  @ApiProperty({ type: [String] })
  @IsArray()
  @ArrayUnique()
  @ArrayMaxSize(1000)
  @IsUUID('4', { each: true })
  permission_ids!: string[];
}
