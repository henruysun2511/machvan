'use client';

import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { toast } from 'sonner';
import { ApiError, extractErrorMessage, getApiErrorCode } from '@/lib/api-error';
import { productService } from '../services/product.service';
import type {
  CreateProductInput,
  ProductQueryParams,
  UpdateProductInput,
} from '../types/product.types';

export const productsKeys = {
  all: () => ['products', useAuthStore.getState().revision] as const,
  lists: () => [...productsKeys.all(), 'list'] as const,
  list: (filters?: ProductQueryParams) => [...productsKeys.lists(), filters] as const,
  details: () => [...productsKeys.all(), 'detail'] as const,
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
  const revision = useAuthStore((s) => s.revision);
  const current = () => useAuthStore.getState().revision === revision;
  const ensureCurrent = () => {
    if (!current()) throw new ApiError('Phiên đã thay đổi', 401, 'SESSION_CHANGED');
  };
  return useMutation({
    mutationFn: (input: CreateProductInput) => {
      ensureCurrent();
      return productService.create(input);
    },
    onSuccess: (created) => {
      if (!current()) return;
      void queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
      toast.success('Đã tạo sản phẩm mới', {
        description: `${created.sku} — ${created.name}`,
      });
    },
  });
}

export function useUpdateProductMutation(id: string) {
  const queryClient = useQueryClient();
  const revision = useAuthStore((s) => s.revision);
  const current = () => useAuthStore.getState().revision === revision;
  const ensureCurrent = () => {
    if (!current()) throw new ApiError('Phiên đã thay đổi', 401, 'SESSION_CHANGED');
  };
  return useMutation({
    mutationFn: (input: UpdateProductInput) => {
      ensureCurrent();
      return productService.update(id, input);
    },
    onSuccess: (updated) => {
      if (!current()) return;
      queryClient.setQueryData(productsKeys.detail(id), updated);
      void queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
      toast.success('Đã cập nhật sản phẩm');
    },
    onError: (err) => {
      if (!current()) return;
      const code = getApiErrorCode(err);
      if (code === 'PRODUCT_VERSION_CONFLICT') {
        void queryClient.invalidateQueries({ queryKey: productsKeys.detail(id) });
        void queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
      }
    },
  });
}

export function useDeleteProductMutation() {
  const queryClient = useQueryClient();
  const revision = useAuthStore((s) => s.revision);
  const current = () => useAuthStore.getState().revision === revision;
  const ensureCurrent = () => {
    if (!current()) throw new ApiError('Phiên đã thay đổi', 401, 'SESSION_CHANGED');
  };
  return useMutation({
    mutationFn: ({ id, rowVersion }: { id: string; rowVersion: number }) => {
      ensureCurrent();
      return productService.remove(id, rowVersion);
    },
    onSuccess: (_data, variables) => {
      if (!current()) return;
      queryClient.removeQueries({ queryKey: productsKeys.detail(variables.id) });
      void queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
      toast.success('Đã xóa sản phẩm');
    },
    onError: (err) => {
      if (!current()) return;
      if (getApiErrorCode(err) === 'PRODUCT_VERSION_CONFLICT') {
        void queryClient.invalidateQueries({ queryKey: productsKeys.lists() });
      }
      toast.error('Không thể xóa sản phẩm', {
        description: extractErrorMessage(err),
      });
    },
  });
}
