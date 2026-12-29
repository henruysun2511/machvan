import axios from 'axios';
import type { ApiErrorPayload } from '@/types/api.types';

export function getApiErrorPayload(error: unknown): ApiErrorPayload | null {
  if (!axios.isAxiosError<ApiErrorPayload>(error)) return null;
  return error.response?.data ?? null;
}

export function getApiErrorCode(error: unknown): string | undefined {
  return getApiErrorPayload(error)?.code;
}

export function extractErrorMessage(
  error: unknown,
  fallback = 'Đã xảy ra lỗi, vui lòng thử lại.',
): string {
  const payload = getApiErrorPayload(error);
  if (payload?.message) return payload.message;
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
