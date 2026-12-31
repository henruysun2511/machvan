import { ApiProperty } from '@nestjs/swagger';

export class PaginationMetaDto {
  @ApiProperty({ example: 1 })
  page!: number;
  @ApiProperty({ example: 20 })
  page_size!: number;
  @ApiProperty({ example: 100 })
  total!: number;
  @ApiProperty({ example: 5 })
  total_pages!: number;
  @ApiProperty({ example: true })
  has_next!: boolean;
  @ApiProperty({ example: false })
  has_previous!: boolean;
}
