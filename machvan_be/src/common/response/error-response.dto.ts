import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ErrorResponseDto {
  @ApiProperty({ example: false })
  success!: false;

  @ApiProperty({ example: 400 })
  statusCode!: number;

  @ApiProperty({ example: 'VALIDATION_ERROR' })
  code!: string;

  @ApiProperty({ example: 'Dữ liệu đầu vào không hợp lệ' })
  message!: string;

  @ApiProperty({ nullable: true, type: Object, example: null })
  data!: null;

  @ApiProperty({ format: 'date-time' })
  timestamp!: string;

  @ApiProperty({ format: 'uuid' })
  request_id!: string;

  @ApiPropertyOptional({
    type: 'object',
    additionalProperties: { type: 'array', items: { type: 'string' } },
  })
  field_errors?: Record<string, string[]>;

  @ApiPropertyOptional({ description: 'Chi tiết bổ sung tùy theo mã lỗi' })
  details?: unknown;
}
