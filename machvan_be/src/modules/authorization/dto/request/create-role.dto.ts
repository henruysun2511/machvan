import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, Length, Matches, IsOptional, MaxLength } from 'class-validator';

export class CreateRoleDto {
  @ApiProperty()
  @IsString()
  @Length(2, 64)
  @Matches(/^[a-z][a-z0-9_-]+$/)
  code!: string;

  @ApiProperty()
  @IsString()
  @Length(1, 120)
  @Matches(/\S/)
  name!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;
}
