import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE,
  MAX_PAGE_SIZE,
} from '../constants/pagination.constant';
export {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE,
  MAX_PAGE_SIZE,
} from '../constants/pagination.constant';

export class PaginationQueryDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Trang bắt đầu từ 1',
    minimum: 1,
    maximum: MAX_PAGE,
    default: DEFAULT_PAGE,
  })
  @Type(() => Number)
  @IsInt({ message: 'Trang phải là số nguyên' })
  @Min(1, { message: 'Trang phải lớn hơn hoặc bằng 1' })
  @Max(MAX_PAGE, { message: 'Trang không được vượt quá 1000000' })
  page: number = DEFAULT_PAGE;

  @ApiPropertyOptional({
    example: 20,
    description: 'Số bản ghi mỗi trang, tối đa 100',
    minimum: 1,
    maximum: MAX_PAGE_SIZE,
    default: DEFAULT_PAGE_SIZE,
  })
  @Type(() => Number)
  @IsInt({ message: 'Số bản ghi mỗi trang phải là số nguyên' })
  @Min(1, { message: 'Số bản ghi mỗi trang phải lớn hơn hoặc bằng 1' })
  @Max(MAX_PAGE_SIZE, { message: 'Mỗi trang tối đa 100 bản ghi' })
  page_size: number = DEFAULT_PAGE_SIZE;

  get skip(): number {
    return (this.page - 1) * this.page_size;
  }
}
