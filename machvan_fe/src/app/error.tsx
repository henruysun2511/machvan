'use client';
import { SpecialPage } from '@/components/common/special-page';
export default function ErrorPage({
  retry,
  reset,
}: {
  error: unknown;
  retry: () => void;
  reset: () => void;
}) {
  return <SpecialPage kind="500" onRetry={retry ?? reset} />;
}
