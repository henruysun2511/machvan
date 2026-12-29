import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ErrorResponseDto {
  @ApiProperty({ example: 'VALIDATION_ERROR' })
  code!: string;

  @ApiProperty({ example: 'Dữ liệu đầu vào không hợp lệ' })
  message!: string;

  @ApiPropertyOptional({
    type: 'object',
    additionalProperties: { type: 'array', items: { type: 'string' } },
  })
  field_errors?: Record<string, string[]>;

  @ApiPropertyOptional({ description: 'Chi tiết bổ sung tùy theo mã lỗi' })
  details?: unknown;
}
