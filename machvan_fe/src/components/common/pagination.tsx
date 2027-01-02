'use client';

import { cn } from '@/lib/cn';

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

function pageNumbers(current: number, totalPages: number): number[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  const start = Math.max(1, Math.min(current - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

const pageButtonBase =
  'inline-flex size-9 items-center justify-center rounded-full bg-soft text-xs font-bold text-ink transition-colors hover:bg-folder-pale disabled:cursor-default disabled:opacity-40';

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

  const pages = pageNumbers(page, totalPages);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-3 text-sm text-muted">
      <span aria-live="polite">
        Trang {page} / {totalPages} ({total} {itemLabel}){isFetching ? ' · Đang cập nhật...' : ''}
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          aria-label="Trang trước"
          className={pageButtonBase}
          disabled={!hasPrevious}
          onClick={() => onPageChange(page - 1)}
        >
          ‹
        </button>
        {pages.map((num) => (
          <button
            key={num}
            type="button"
            aria-current={num === page ? 'page' : undefined}
            className={cn(pageButtonBase, num === page && 'bg-primary text-white hover:bg-primary')}
            onClick={() => onPageChange(num)}
          >
            {num}
          </button>
        ))}
        <button
          type="button"
          aria-label="Trang sau"
          className={pageButtonBase}
          disabled={!hasNext}
          onClick={() => onPageChange(page + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
