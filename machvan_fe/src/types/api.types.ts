export interface ApiSuccessResponse<T> {
  success: true;
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
  request_id: string;
}

export interface ApiErrorResponse {
  success: false;
  statusCode: number;
  code: string;
  message: string;
  data: null;
  timestamp: string;
  request_id: string;
  field_errors?: Record<string, string[]>;
  details?: unknown;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;
/** Wire types during migration keep legacy servers supported. HTTP errors are handled by Axios. */
export type ApiSuccessPayload<T> = Omit<ApiSuccessResponse<T>, 'request_id'> & {
  request_id?: string;
};
export type ApiErrorPayload = Partial<ApiErrorResponse>;

export interface PaginationMeta {
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
  has_next: boolean;
  has_previous: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMeta;
}

export type LegacyPaginatedResponse<T> = { items: T[] } & PaginationMeta;

export function normalizePagination<T>(
  value: PaginatedResponse<T> | LegacyPaginatedResponse<T>,
): PaginatedResponse<T> {
  if ('pagination' in value) return { items: value.items, pagination: value.pagination };
  const { items, page, page_size, total, total_pages, has_next, has_previous } = value;
  return { items, pagination: { page, page_size, total, total_pages, has_next, has_previous } };
}

export interface PaginationParams {
  page?: number;
  page_size?: number;
}

export type SortOrder = 'ASC' | 'DESC';
