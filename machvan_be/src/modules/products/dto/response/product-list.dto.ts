import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponse } from '../../../../common/response/paginated-response';
import { ProductResponseDto } from './product-response.dto';

export class ProductListDto extends PaginatedResponse<ProductResponseDto> {
  @ApiProperty({
    type: [ProductResponseDto],
    description: 'Sản phẩm trên trang hiện tại',
  })
  items!: ProductResponseDto[];

  // Deprecated aliases for clients deployed before the response migration.
  @ApiProperty({ example: 1, deprecated: true })
  page!: number;
  @ApiProperty({ example: 20, deprecated: true })
  page_size!: number;
  @ApiProperty({ example: 100, deprecated: true })
  total!: number;

  @ApiProperty({
    deprecated: true,
    example: 5,
    description: 'Tổng số trang, bằng 0 khi chưa có dữ liệu',
  })
  total_pages!: number;

  @ApiProperty({ example: true, deprecated: true, description: 'Có trang tiếp theo' })
  has_next!: boolean;

  @ApiProperty({ example: false, deprecated: true, description: 'Có trang trước' })
  has_previous!: boolean;
}
