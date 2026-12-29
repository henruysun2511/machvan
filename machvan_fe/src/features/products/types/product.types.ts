import type {
  PaginatedResponse,
  PaginationParams,
  SortOrder,
} from '@/types/api.types';

export type ProductStatus = 'draft' | 'active' | 'archived';

export type ProductSortBy =
  | 'created_at'
  | 'updated_at'
  | 'name'
  | 'sku'
  | 'price_vnd'
  | 'stock';

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  category: string | null;
  price_vnd: string;
  stock: number;
  status: ProductStatus;
  is_featured: boolean;
  row_version: number;
  created_at: string;
  updated_at: string;
}

export type ProductListResponse = PaginatedResponse<Product>;

export interface ProductQueryParams extends PaginationParams {
  q?: string;
  status?: ProductStatus;
  category?: string;
  is_featured?: boolean;
  in_stock?: boolean;
  price_min?: string;
  price_max?: string;
  sort_by?: ProductSortBy;
  sort_order?: SortOrder;
}

export interface CreateProductInput {
  sku: string;
  name: string;
  description?: string | null;
  category?: string | null;
  price_vnd: string;
  stock?: number;
  status?: ProductStatus;
  is_featured?: boolean;
}

export interface UpdateProductInput extends Partial<CreateProductInput> {
  row_version: number;
}
