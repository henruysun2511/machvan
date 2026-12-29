import { apiClient } from '@/lib/api-client';
import type { ApiResponse } from '@/types/api.types';
import type {
  CreateProductInput,
  Product,
  ProductListResponse,
  ProductQueryParams,
  UpdateProductInput,
} from '../types/product.types';

const PRODUCTS_BASE_URL = '/products';

export const productService = {
  async list(
    params: ProductQueryParams,
    signal?: AbortSignal,
  ): Promise<ProductListResponse> {
    const res = await apiClient.get<ApiResponse<ProductListResponse>>(
      PRODUCTS_BASE_URL,
      { params, signal },
    );
    return res.data.data;
  },

  async getById(id: string, signal?: AbortSignal): Promise<Product> {
    const res = await apiClient.get<ApiResponse<Product>>(
      `${PRODUCTS_BASE_URL}/${id}`,
      { signal },
    );
    return res.data.data;
  },

  async create(input: CreateProductInput): Promise<Product> {
    const res = await apiClient.post<ApiResponse<Product>>(
      PRODUCTS_BASE_URL,
      input,
    );
    return res.data.data;
  },

  async update(id: string, input: UpdateProductInput): Promise<Product> {
    const res = await apiClient.patch<ApiResponse<Product>>(
      `${PRODUCTS_BASE_URL}/${id}`,
      input,
    );
    return res.data.data;
  },

  async remove(id: string, rowVersion: number): Promise<void> {
    await apiClient.delete(`${PRODUCTS_BASE_URL}/${id}`, {
      params: { row_version: rowVersion },
    });
  },
};
