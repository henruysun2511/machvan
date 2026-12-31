'use client';
import { useCallback, useState } from 'react';
import { useDebounce } from '@/hooks/use-debounce';
import type { AuthorizationQueryParams } from '../types/authorization.types';

export function useAuthorizationFilter() {
  const [searchInput, setSearchInputState] = useState('');
  const [page, setPage] = useState(1);
  const search = useDebounce(searchInput.trim(), 300);
  const setSearchInput = useCallback((value: string) => {
    setSearchInputState(value);
    setPage(1);
  }, []);
  const params: AuthorizationQueryParams = { page, page_size: 20, ...(search ? { search } : {}) };
  return { params, searchInput, setSearchInput, page, setPage };
}
