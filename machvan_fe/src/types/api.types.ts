export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
  has_next: boolean;
  has_previous: boolean;
}

export interface PaginationParams {
  page?: number;
  page_size?: number;
}

export type SortOrder = 'ASC' | 'DESC';

export interface ApiErrorPayload {
  code?: string;
  message?: string;
  field_errors?: Record<string, string[]>;
  details?: unknown;
}
