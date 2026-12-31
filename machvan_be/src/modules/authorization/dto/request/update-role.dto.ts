import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length, Matches, MaxLength, IsBoolean } from 'class-validator';
import { VersionDto } from './role-version.dto';

export class UpdateRoleDto extends VersionDto {
  @ApiProperty()
  @IsString()
  @Length(1, 120)
  @Matches(/\S/)
  name!: string;

  @ApiProperty()
  @IsString()
  @MaxLength(500)
  description!: string;

  @ApiProperty()
  @IsBoolean()
  is_active!: boolean;
}
