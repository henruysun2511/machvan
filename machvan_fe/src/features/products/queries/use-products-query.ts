'use client';

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { toast } from 'sonner';
import { extractErrorMessage, getApiErrorCode } from '@/lib/api-error';
import { productService } from '../services/product.service';
import type {
  CreateProductInput,
  ProductQueryParams,
  UpdateProductInput,
} from '../types/product.types';

export const productsKeys = {
  all: ['products'] as const,
  lists: () => [...productsKeys.all, 'list'] as const,
  list: (filters?: ProductQueryParams) =>
    [...productsKeys.lists(), filters] as const,
  details: () => [...productsKeys.all, 'detail'] as const,
  detail: (id: string) => [...productsKeys.details(), id] as const,
};

export function useProductsQuery(filters: ProductQueryParams) {
  return useQuery({
    queryKey: productsKeys.list(filters),
    queryFn: ({ signal }) => productService.list(filters, signal),
    placeholderData: keepPreviousData,
  });
}

export function useProductDetailQuery(id: string) {
  return useQuery({
    queryKey: productsKeys.detail(id),
    queryFn: ({ signal }) => productService.getById(id, signal),
    enabled: !!id,
  });
}

export function useCreateProductMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateProductInput) => productService.create(input),
    onSuccess: (created) => {
      void queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
      toast.success('Đã tạo sản phẩm mới', {
        description: `${created.sku} — ${created.name}`,
      });
    },
    onError: (err) => {
      toast.error('Không thể tạo sản phẩm', {
        description: extractErrorMessage(err),
      });
    },
  });
}

export function useUpdateProductMutation(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateProductInput) => productService.update(id, input),
    onSuccess: (updated) => {
      queryClient.setQueryData(productsKeys.detail(id), updated);
      void queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
      toast.success('Đã cập nhật sản phẩm');
    },
    onError: (err) => {
      const code = getApiErrorCode(err);
      if (code === 'PRODUCT_VERSION_CONFLICT') {
        void queryClient.invalidateQueries({ queryKey: productsKeys.detail(id) });
        void queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
      }
      toast.error('Không thể cập nhật sản phẩm', {
        description: extractErrorMessage(err),
      });
    },
  });
}

export function useDeleteProductMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, rowVersion }: { id: string; rowVersion: number }) =>
      productService.remove(id, rowVersion),
    onSuccess: (_data, variables) => {
      queryClient.removeQueries({ queryKey: productsKeys.detail(variables.id) });
      void queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
      toast.success('Đã xóa sản phẩm');
    },
    onError: (err) => {
      if (getApiErrorCode(err) === 'PRODUCT_VERSION_CONFLICT') {
        void queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
      }
      toast.error('Không thể xóa sản phẩm', {
        description: extractErrorMessage(err),
      });
    },
  });
}
