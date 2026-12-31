import { Skeleton } from '@/components/ui';
export function LoadingState({ message = 'Đang tải dữ liệu...' }: { message?: string }) {
  return (
    <div role="status" aria-live="polite" className="space-y-4 p-6">
      <p className="flex items-center gap-2 text-sm text-muted">
        <span
          className="size-4 animate-spin rounded-full border-2 border-line border-t-primary"
          aria-hidden="true"
        />
        {message}
      </p>
      <div aria-hidden="true" className="space-y-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-10" />
        ))}
      </div>
    </div>
  );
}
