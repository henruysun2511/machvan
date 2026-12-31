import { apiClient } from '@/lib/api-client';
import type { ApiSuccessPayload, PaginatedResponse } from '@/types/api.types';
import type { RbacQueryParams } from '../types/rbac.types';

export async function listRbac<T>(
  path: string,
  params: RbacQueryParams,
  signal?: AbortSignal,
): Promise<PaginatedResponse<T>> {
  const res = await apiClient.get<ApiSuccessPayload<PaginatedResponse<T>>>(path, {
    params,
    signal,
  });
  return res.data.data;
}
export async function listAllRbac<T>(path: string, signal?: AbortSignal): Promise<T[]> {
  const items: T[] = [];
  for (let page = 1; ; page++) {
    const data = await listRbac<T>(path, { page, page_size: 100 }, signal);
    items.push(...data.items);
    if (!data.pagination.has_next) return items;
  }
}
