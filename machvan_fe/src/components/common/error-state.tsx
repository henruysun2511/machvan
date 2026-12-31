import { Button } from '@/components/ui';
import { StatePanel } from './state-panel';
export function ErrorState({
  message = 'Không thể tải dữ liệu.',
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <StatePanel
      illustration="connection-error"
      title="Không thể tải dữ liệu"
      message={message}
      role="alert"
      action={
        onRetry && (
          <Button onClick={onRetry} variant="secondary">
            Thử lại
          </Button>
        )
      }
    />
  );
}
