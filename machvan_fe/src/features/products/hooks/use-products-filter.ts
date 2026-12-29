'use client';

import { useCallback, useState } from 'react';
import { useDebounce } from '@/hooks/use-debounce';
import type {
  ProductQueryParams,
  ProductSortBy,
  ProductStatus,
} from '../types/product.types';

export function useProductsFilter() {
  const [searchInput, setSearchInputState] = useState('');
  const debouncedQ = useDebounce(searchInput.trim(), 300);
  const [status, setStatus] = useState<ProductStatus | ''>('');
  const [inStock, setInStock] = useState<'all' | 'true' | 'false'>('all');
  const [sortBy, setSortBy] = useState<ProductSortBy>('created_at');
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const setSearchInput = useCallback((value: string) => {
    setSearchInputState(value);
    setPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setSearchInputState('');
    setStatus('');
    setInStock('all');
    setSortBy('created_at');
    setPage(1);
  }, []);

  const params: ProductQueryParams = {
    page,
    page_size: pageSize,
    ...(debouncedQ ? { q: debouncedQ } : {}),
    ...(status ? { status } : {}),
    ...(inStock !== 'all' ? { in_stock: inStock === 'true' } : {}),
    sort_by: sortBy,
  };

  return {
    params,
    searchInput,
    setSearchInput,
    status,
    setStatus: (val: ProductStatus | '') => {
      setStatus(val);
      setPage(1);
    },
    inStock,
    setInStock: (val: 'all' | 'true' | 'false') => {
      setInStock(val);
      setPage(1);
    },
    sortBy,
    setSortBy: (val: ProductSortBy) => {
      setSortBy(val);
      setPage(1);
    },
    page,
    setPage,
    resetFilters,
  };
}
