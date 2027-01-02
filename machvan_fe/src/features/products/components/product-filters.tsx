'use client';

import { Search } from 'lucide-react';
import { DropdownSelect, Input } from '@/components/ui';
import type { ProductSortBy, ProductStatus } from '../types/product.types';

const STATUS_OPTIONS = [
  { value: '', label: 'Tất cả trạng thái' },
  { value: 'draft', label: 'Nháp' },
  { value: 'active', label: 'Đang bán' },
  { value: 'archived', label: 'Lưu trữ' },
] as const;

const SORT_OPTIONS = [
  { value: 'created_at', label: 'Mới nhất' },
  { value: 'updated_at', label: 'Cập nhật gần đây' },
  { value: 'name', label: 'Tên (A–Z)' },
  { value: 'sku', label: 'SKU' },
  { value: 'price_vnd', label: 'Giá (VND)' },
  { value: 'stock', label: 'Tồn kho' },
] as const;

interface ProductFiltersProps {
  searchInput: string;
  onSearchChange: (value: string) => void;
  status: ProductStatus | '';
  onStatusChange: (value: ProductStatus | '') => void;
  sortBy: ProductSortBy;
  onSortByChange: (value: ProductSortBy) => void;
}

export function ProductFilters({
  searchInput,
  onSearchChange,
  status,
  onStatusChange,
  sortBy,
  onSortByChange,
}: ProductFiltersProps) {
  return (
    <section className="grid grid-cols-1 gap-2.5 sm:grid-cols-4" role="search" aria-label="Bộ lọc">
      <div className="relative sm:col-span-2">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
        <Input
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Tìm sản phẩm"
          placeholder="Tìm theo SKU, tên hoặc mô tả..."
          className="pl-9"
        />
      </div>

      <DropdownSelect
        ariaLabel="Trạng thái sản phẩm"
        value={status}
        options={STATUS_OPTIONS}
        onChange={(val) => onStatusChange(val as ProductStatus | '')}
      />

      <DropdownSelect
        ariaLabel="Sắp xếp sản phẩm"
        value={sortBy}
        options={SORT_OPTIONS}
        onChange={(val) => onSortByChange(val as ProductSortBy)}
      />
    </section>
  );
}
