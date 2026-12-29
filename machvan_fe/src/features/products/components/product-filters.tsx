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
    <section className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4">
      <div className="relative sm:col-span-2">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <Input
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Tìm theo SKU, tên hoặc mô tả..."
          className="pl-9"
        />
      </div>

      <Select
        value={status}
        onChange={(e) => onStatusChange(e.target.value as ProductStatus | '')}
      >
        <option value="">Tất cả trạng thái</option>
        <option value="draft">Nháp</option>
        <option value="active">Đang bán</option>
        <option value="archived">Lưu trữ</option>
      </Select>

      <Select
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
