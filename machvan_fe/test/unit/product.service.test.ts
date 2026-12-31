import { describe, expect, it, vi } from 'vitest';
import { apiClient } from '@/lib/api-client';
import { productService } from '@/features/products';

describe('productService', () => {
  it('passes query params and AbortSignal to list()', async () => {
    const getSpy = vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      data: {
        success: true,
        statusCode: 200,
        message: 'OK',
        timestamp: '2026-12-29T00:00:00Z',
        data: {
          items: [],
          page: 1,
          page_size: 20,
          total: 0,
          total_pages: 0,
          has_next: false,
          has_previous: false,
        },
      },
    });
    const controller = new AbortController();

    const result = await productService.list(
      { page: 1, page_size: 20, status: 'active' },
      controller.signal,
    );

    expect(getSpy).toHaveBeenCalledWith('/products', {
      params: { page: 1, page_size: 20, status: 'active' },
      signal: controller.signal,
    });
    expect(result.pagination.total).toBe(0);
  });

  it('reads the new nested response without depending on legacy aliases', async () => {
    vi.spyOn(apiClient, 'get').mockResolvedValueOnce({
      data: {
        success: true,
        statusCode: 200,
        data: {
          items: [],
          pagination: {
            page: 2,
            page_size: 20,
            total: 25,
            total_pages: 2,
            has_next: false,
            has_previous: true,
          },
        },
      },
    });
    const result = await productService.list({ page: 2 });
    expect(result.pagination).toMatchObject({ page: 2, total: 25, has_previous: true });
  });

  it('sends row_version as query param on remove()', async () => {
    const deleteSpy = vi.spyOn(apiClient, 'delete').mockResolvedValueOnce({ data: undefined });

    await productService.remove('prod-1', 3);

    expect(deleteSpy).toHaveBeenCalledWith('/products/prod-1', {
      params: { row_version: 3 },
    });
  });
});
