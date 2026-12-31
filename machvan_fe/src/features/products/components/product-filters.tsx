'use client';

import { Search } from 'lucide-react';
import { Input, Select } from '@/components/ui';
import type { ProductSortBy, ProductStatus } from '../types/product.types';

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
    <section className="grid grid-cols-1 gap-3 rounded-xl border border-line bg-white p-4 sm:grid-cols-4">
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

      <Select
        aria-label="Trạng thái sản phẩm"
        value={status}
        onChange={(e) => onStatusChange(e.target.value as ProductStatus | '')}
      >
        <option value="">Tất cả trạng thái</option>
        <option value="draft">Nháp</option>
        <option value="active">Đang bán</option>
        <option value="archived">Lưu trữ</option>
      </Select>

      <Select
        aria-label="Sắp xếp sản phẩm"
        value={sortBy}
        onChange={(e) => onSortByChange(e.target.value as ProductSortBy)}
      >
        <option value="created_at">Mới nhất</option>
        <option value="updated_at">Cập nhật gần đây</option>
        <option value="name">Tên (A–Z)</option>
        <option value="sku">SKU</option>
        <option value="price_vnd">Giá (VND)</option>
        <option value="stock">Tồn kho</option>
      </Select>
    </section>
  );
}
