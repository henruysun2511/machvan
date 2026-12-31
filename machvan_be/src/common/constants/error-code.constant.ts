import { HttpStatus } from '@nestjs/common';

export const ErrorCode = {
  VALIDATION: 'VALIDATION_ERROR',
  INTERNAL: 'INTERNAL_ERROR',
  DATABASE: 'DATABASE_ERROR',
  HTTP: 'HTTP_EXCEPTION',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  UNAVAILABLE: 'SERVICE_UNAVAILABLE',
} as const;

export function httpErrorCode(status: number): string {
  return HttpStatus[status] ?? ErrorCode.HTTP;
}
