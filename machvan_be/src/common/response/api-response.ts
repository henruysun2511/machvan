import { ApiProperty } from '@nestjs/swagger';

/** Successful JSON responses. HTTP 204 endpoints intentionally return no body. */
export class ApiResponse<T> {
  @ApiProperty({ type: Boolean, example: true })
  success: true = true;

  @ApiProperty({ example: 200 })
  statusCode!: number;

  @ApiProperty({ example: 'Thao tác thành công' })
  message!: string;

  // Generic data is specified by SwaggerDoc, not reflected as Object.
  data!: T;

  @ApiProperty({ type: String, format: 'date-time', example: '2026-12-13T08:00:00.000Z' })
  timestamp = new Date().toISOString();

  @ApiProperty({ format: 'uuid' })
  request_id!: string;

  static success<T>(data: T, message: string, statusCode = 200): ApiResponse<T> {
    return Object.assign(new ApiResponse<T>(), { data, message, statusCode });
  }
  static created<T>(data: T, message: string): ApiResponse<T> {
    return ApiResponse.success(data, message, 201);
  }
}
