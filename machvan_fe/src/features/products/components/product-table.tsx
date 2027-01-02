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
  Tooltip,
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
            <TableCell className="font-mono text-xs font-medium text-ink">{item.sku}</TableCell>
            <TableCell className="font-medium text-ink">
              <button
                type="button"
                onClick={() => onView(item.id)}
                className="text-left hover:underline"
              >
                {item.name}
              </button>
            </TableCell>
            <TableCell className="text-muted">{item.category ?? '—'}</TableCell>
            <TableCell className="text-right font-medium text-ink">
              {formatVnd(item.price_vnd)}
            </TableCell>
            <TableCell className="text-right text-ink">{item.stock}</TableCell>
            <TableCell>
              <ProductStatusBadge status={item.status} />
            </TableCell>
            <TableCell className="text-right">
              <div className="inline-flex items-center gap-1">
                <Tooltip content="Xem chi tiết" align="right">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onView(item.id)}
                    aria-label="Xem chi tiết"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </Tooltip>
                {canWrite && (
                  <>
                    <Tooltip content="Chỉnh sửa" align="right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(item)}
                        aria-label="Chỉnh sửa"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </Tooltip>
                    <Tooltip content="Xóa" align="right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDelete(item)}
                        aria-label="Xóa"
                        className="hover:bg-danger-soft hover:text-danger"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </Tooltip>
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
