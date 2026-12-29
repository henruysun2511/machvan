export function LoadingState({
  message = 'Đang tải dữ liệu...',
}: {
  message?: string;
}) {
  return (
    <div className="p-10 text-center text-sm text-slate-500">{message}</div>
  );
}

export function EmptyState({
  message = 'Chưa có dữ liệu.',
}: {
  message?: string;
}) {
  return (
    <div className="p-10 text-center text-sm text-slate-500">{message}</div>
  );
}

export function ErrorState({
  message = 'Không thể tải dữ liệu.',
}: {
  message?: string;
}) {
  return (
    <div className="p-10 text-center text-sm text-red-600">{message}</div>
  );
}
