import axios from 'axios';
import type { ApiErrorPayload } from '@/types/api.types';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly code?: string,
    readonly fieldErrors?: Record<string, string[]>,
    readonly requestId?: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
export function getApiErrorPayload(error: unknown): ApiErrorPayload | null {
  if (!axios.isAxiosError<ApiErrorPayload>(error)) return null;
  const payload = error.response?.data;
  return payload && typeof payload === 'object' && !Array.isArray(payload) ? payload : null;
}
export function toApiError(
  error: unknown,
  fallback = 'Đã xảy ra lỗi, vui lòng thử lại.',
): ApiError {
  if (error instanceof ApiError) return error;
  if (!axios.isAxiosError(error)) return new ApiError(fallback);
  const payload = getApiErrorPayload(error);
  const status = error.response?.status;
  const message =
    typeof payload?.message === 'string' && payload.message
      ? payload.message
      : error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT'
        ? 'Yêu cầu quá thời gian chờ'
        : !error.response
          ? 'Không thể kết nối máy chủ'
          : fallback;
  const fields = Object.fromEntries(
    Object.entries(payload?.field_errors ?? {}).filter(
      ([, v]) => Array.isArray(v) && v.every((x) => typeof x === 'string'),
    ),
  );
  return new ApiError(
    message,
    status,
    typeof payload?.code === 'string' ? payload.code : undefined,
    fields,
    typeof payload?.request_id === 'string' ? payload.request_id : undefined,
  );
}
export function getApiErrorCode(error: unknown): string | undefined {
  return toApiError(error).code;
}
export function extractErrorMessage(error: unknown, fallback?: string): string {
  return toApiError(error, fallback).message;
}
