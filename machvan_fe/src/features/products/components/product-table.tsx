'use client';

import { Eye, Pencil, Trash2 } from 'lucide-react';
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui';
import { formatVnd } from '@/lib/format';
import type { Product } from '../types/product.types';
import { ProductStatusBadge } from './product-status-badge';

interface ProductTableProps {
  items: Product[];
  canWrite: boolean;
  onView: (id: string) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductTable({ items, canWrite, onView, onEdit, onDelete }: ProductTableProps) {
  return (
    <Table>
      <TableHeader>
        <tr>
          <TableHead>SKU</TableHead>
          <TableHead>Tên sản phẩm</TableHead>
          <TableHead>Danh mục</TableHead>
          <TableHead className="text-right">Giá</TableHead>
          <TableHead className="text-right">Tồn kho</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead className="text-right">Thao tác</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.id}>
            <TableCell className="font-mono text-xs font-medium text-slate-700">
              {item.sku}
            </TableCell>
            <TableCell className="font-medium text-slate-900">
              <button
                type="button"
                onClick={() => onView(item.id)}
                className="text-left hover:underline"
              >
                {item.name}
              </button>
            </TableCell>
            <TableCell className="text-slate-600">{item.category ?? '—'}</TableCell>
            <TableCell className="text-right font-medium text-slate-900">
              {formatVnd(item.price_vnd)}
            </TableCell>
            <TableCell className="text-right text-slate-700">{item.stock}</TableCell>
            <TableCell>
              <ProductStatusBadge status={item.status} />
            </TableCell>
            <TableCell className="text-right">
              <div className="inline-flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onView(item.id)}
                  title="Xem chi tiết"
                >
                  <Eye className="h-4 w-4" />
                </Button>
                {canWrite && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(item)}
                      title="Chỉnh sửa"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDelete(item)}
                      title="Xóa"
                      className="hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
