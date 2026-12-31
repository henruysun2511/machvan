'use client';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/800.css';
import './globals.css';
import { SpecialPage } from '@/components/common/special-page';
export default function GlobalError({
  retry,
  reset,
}: {
  error: unknown;
  retry: () => void;
  reset: () => void;
}) {
  return (
    <html lang="vi">
      <body>
        <SpecialPage kind="500" onRetry={retry ?? reset} />
      </body>
    </html>
  );
}
