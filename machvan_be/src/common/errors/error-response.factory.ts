import type { Response } from 'express';
import { requestId } from '../middleware/request-id.middleware';
import type { ErrorResponseDto } from '../response/error-response.dto';

export type ErrorPayload = Pick<ErrorResponseDto, 'code' | 'message' | 'field_errors' | 'details'>;

export function errorResponse(
  response: Response,
  statusCode: number,
  payload: ErrorPayload,
): ErrorResponseDto {
  return {
    success: false,
    statusCode,
    code: payload.code,
    message: payload.message,
    data: null,
    timestamp: new Date().toISOString(),
    request_id: requestId(response),
    ...(payload.field_errors ? { field_errors: payload.field_errors } : {}),
    ...(payload.details !== undefined ? { details: payload.details } : {}),
  };
}
