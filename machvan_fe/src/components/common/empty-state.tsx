import { StatePanel } from './state-panel';
export function EmptyState({
  message = 'Chưa có dữ liệu.',
  filtered = false,
}: {
  message?: string;
  filtered?: boolean;
}) {
  return (
    <StatePanel
      illustration={filtered ? 'no-results' : 'empty'}
      title={filtered ? 'Không tìm thấy kết quả' : 'Chưa có dữ liệu'}
      message={message}
      role="status"
    />
  );
}
