import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class VersionDto {
  @ApiProperty()
  @IsInt()
  @Min(1)
  version!: number;
}
