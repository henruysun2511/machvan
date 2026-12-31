import { ApiProperty } from '@nestjs/swagger';
import { PaginationMetaDto } from './pagination-meta.dto';

export class PaginatedResponse<T> {
  @ApiProperty({ isArray: true })
  items!: T[];

  @ApiProperty({ type: PaginationMetaDto })
  pagination!: PaginationMetaDto;

  static of<T>(items: T[], total: number, page: number, page_size: number): PaginatedResponse<T> {
    const total_pages = Math.ceil(total / page_size);
    return Object.assign(new PaginatedResponse<T>(), {
      items,
      pagination: {
        page,
        page_size,
        total,
        total_pages,
        has_next: page < total_pages,
        has_previous: page > 1 && total > 0,
      },
    });
  }
}
