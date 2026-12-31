import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';

import { errorResponse, type ErrorPayload } from '../errors/error-response.factory';
import { ErrorCode, httpErrorCode } from '../constants/error-code.constant';

/**
 * HttpExceptionFilter — Chuẩn hóa lỗi trả về: { code, message, field_errors?, details? }.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    if (response.headersSent) return;

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let body: ErrorPayload;

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const exRes = exception.getResponse();

      if (typeof exRes === 'object' && exRes !== null && 'code' in exRes) {
        const typed = exRes as Partial<ErrorPayload>;
        body = {
          code: typed.code || 'HTTP_EXCEPTION',
          message: typed.message || 'Lỗi yêu cầu',
          ...(typed.field_errors ? { field_errors: typed.field_errors } : {}),
          ...(typed.details !== undefined ? { details: typed.details } : {}),
        };
      } else if (typeof exRes === 'object' && exRes !== null) {
        const rawRes = exRes as Record<string, unknown>;
        const rawMessage = rawRes.message;

        if (Array.isArray(rawMessage)) {
          body = {
            code: ErrorCode.VALIDATION,
            message: 'Dữ liệu không hợp lệ',
            details: rawMessage,
          };
        } else {
          body = {
            code:
              typeof rawRes.error === 'string'
                ? rawRes.error.toUpperCase().replace(/\s+/g, '_')
                : httpErrorCode(statusCode),
            message:
              typeof rawMessage === 'string' ? rawMessage : 'Lỗi yêu cầu',
          };
        }
      } else {
        body = {
          code: httpErrorCode(statusCode),
          message: typeof exRes === 'string' ? exRes : 'Lỗi yêu cầu',
        };
      }
    } else {
      this.logger.error(
        `Unhandled exception type: ${exception instanceof Error ? exception.constructor.name : typeof exception}`,
      );
      body = {
        code: ErrorCode.INTERNAL,
        message: 'Lỗi hệ thống, vui lòng thử lại sau',
      };
    }

    if (statusCode >= 500) {
      body = { code: statusCode === 503 ? ErrorCode.UNAVAILABLE : ErrorCode.INTERNAL, message: 'Lỗi hệ thống, vui lòng thử lại sau' };
    }
    response.status(statusCode).json(errorResponse(response, statusCode, body));
  }
}
