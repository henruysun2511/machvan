import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus, Logger } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { Response } from 'express';
import { errorResponse } from '../errors/error-response.factory';
import { requestId } from '../middleware/request-id.middleware';
import { ErrorCode } from '../constants/error-code.constant';

/**
 * TypeOrmExceptionFilter — Chuyển đổi lỗi PostgreSQL sang HTTP status & { code, message }.
 */
@Catch(QueryFailedError)
export class TypeOrmExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(TypeOrmExceptionFilter.name);

  catch(exception: QueryFailedError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    if (response.headersSent) {
      if (!response.writableEnded) response.destroy();
      return;
    }

    const driverError = exception.driverError as { code?: string; detail?: string } | undefined;
    const pgCode = driverError?.code;

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let code: string = ErrorCode.DATABASE;
    let message = 'Lỗi hệ thống, vui lòng thử lại sau';

    switch (pgCode) {
      case '23505': // unique_violation
        statusCode = HttpStatus.CONFLICT;
        code = ErrorCode.DUPLICATE_RESOURCE;
        message = 'Dữ liệu bị trùng lặp hoặc đã tồn tại';
        break;
      case '23503': // foreign_key_violation
        statusCode = HttpStatus.UNPROCESSABLE_ENTITY;
        code = ErrorCode.INVALID_REFERENCE;
        message = 'Tham chiếu dữ liệu không hợp lệ';
        break;
      case '23514': // check_violation
        statusCode = HttpStatus.UNPROCESSABLE_ENTITY;
        code = ErrorCode.BUSINESS_CONSTRAINT;
        message = 'Dữ liệu vi phạm ràng buộc nghiệp vụ';
        break;
      case '22P02': // invalid_text_representation (vd: UUID sai định dạng)
        statusCode = HttpStatus.BAD_REQUEST;
        code = ErrorCode.INVALID_FORMAT;
        message = 'Định dạng dữ liệu không hợp lệ';
        break;
      case '40001': // serialization_failure
      case '40P01': // deadlock_detected
        statusCode = HttpStatus.CONFLICT;
        code = ErrorCode.CONCURRENT_MODIFICATION;
        message = 'Xung đột thao tác đồng thời, vui lòng thử lại';
        break;
      default:
        this.logger.error(`request_id=${requestId(response)} Postgres error [${pgCode}]`);
        break;
    }

    response.status(statusCode).json(errorResponse(response, statusCode, { code, message }));
  }
}
