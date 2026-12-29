'use client';

import { Button } from '@/components/ui';

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  hasPrevious: boolean;
  hasNext: boolean;
  isFetching?: boolean;
  itemLabel?: string;
  onPageChange: (page: number) => void;
}

export function Pagination({
  page,
  totalPages,
  total,
  hasPrevious,
  hasNext,
  isFetching,
  itemLabel = 'mục',
  onPageChange,
}: PaginationProps) {
  if (total <= 0) return null;

  return (
    <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm text-slate-600">
      <span>
        Trang {page} / {totalPages} ({total} {itemLabel})
        {isFetching ? ' · Đang cập nhật...' : ''}
      </span>
      <div className="flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          disabled={!hasPrevious}
          onClick={() => onPageChange(page - 1)}
        >
          Trang trước
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={!hasNext}
          onClick={() => onPageChange(page + 1)}
        >
          Trang sau
        </Button>
      </div>
    </div>
  );
}
