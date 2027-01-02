import type { ReactNode } from 'react';
import { Button, type ButtonProps } from '@/components/ui';
import { StatePanel } from './state-panel';

export type EmptyStateVariant =
  | 'empty'
  | 'no-results'
  | 'no-filter-match'
  | 'scanner-waiting'
  | 'clean-tray'
  | 'trash-empty'
  | 'no-notifications'
  | 'forbidden'
  | 'connection-error';

const variantDefaults: Record<
  EmptyStateVariant,
  { title: string; message: string; buttonVariant: ButtonProps['variant'] }
> = {
  empty: {
    title: 'Chưa có dữ liệu',
    message: 'Tạo mục đầu tiên để bắt đầu.',
    buttonVariant: 'primary',
  },
  'no-results': {
    title: 'Không tìm thấy kết quả',
    message: 'Kiểm tra lại từ khóa hoặc thử từ khóa ngắn hơn.',
    buttonVariant: 'primary',
  },
  'no-filter-match': {
    title: 'Không có dữ liệu khớp bộ lọc',
    message: 'Bỏ bớt điều kiện lọc để xem thêm kết quả.',
    buttonVariant: 'primary',
  },
  'scanner-waiting': {
    title: 'Chưa có tài liệu số hóa',
    message: 'Quét tài liệu giấy hoặc tải lên bản quét đã có.',
    buttonVariant: 'primary',
  },
  'clean-tray': {
    title: 'Đã duyệt xong',
    message: 'Không còn yêu cầu nào chờ bạn phê duyệt.',
    buttonVariant: 'primary',
  },
  'trash-empty': {
    title: 'Không có dữ liệu chờ xóa',
    message: 'Các mục hết hạn hoặc chờ xử lý sẽ xuất hiện tại đây.',
    buttonVariant: 'primary',
  },
  'no-notifications': {
    title: 'Chưa có thông báo',
    message: 'Cập nhật mới sẽ hiển thị ở đây.',
    buttonVariant: 'primary',
  },
  forbidden: {
    title: 'Bạn chưa có quyền xem',
    message: 'Nội dung này được giới hạn. Liên hệ quản trị viên để được cấp quyền.',
    buttonVariant: 'primary',
  },
  'connection-error': {
    title: 'Không thể tải dữ liệu',
    message: 'Kiểm tra kết nối mạng rồi thử lại.',
    buttonVariant: 'primary',
  },
};

export interface EmptyStateProps {
  variant?: EmptyStateVariant;
  filtered?: boolean;
  title?: string;
  message?: string;
  action?: ReactNode;
  actionLabel?: string;
  actionVariant?: ButtonProps['variant'];
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  variant,
  filtered = false,
  title,
  message,
  action,
  actionLabel,
  actionVariant,
  onAction,
  className,
}: EmptyStateProps) {
  const resolvedVariant: EmptyStateVariant = variant ?? (filtered ? 'no-results' : 'empty');
  const defaults = variantDefaults[resolvedVariant];
  const resolvedAction =
    action ??
    (actionLabel && onAction ? (
      <Button
        size="sm"
        className="h-10 px-4 text-[13px]"
        variant={actionVariant ?? defaults.buttonVariant}
        onClick={onAction}
      >
        {actionLabel}
      </Button>
    ) : undefined);

  return (
    <StatePanel
      illustration={resolvedVariant}
      title={title ?? defaults.title}
      message={message ?? defaults.message}
      action={resolvedAction}
      role={resolvedVariant === 'connection-error' ? 'alert' : 'status'}
      className={className ?? 'rounded-panel border border-line'}
    />
  );
}
