'use client';

import { useState, type ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { getQueryClient } from '@/lib/query-client';
import { AuthInitializer } from '@/features/auth';
import { AuthorizationInitializer } from '@/features/authorization';

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(getQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthInitializer>
        <AuthorizationInitializer>{children}</AuthorizationInitializer>
      </AuthInitializer>
      <Toaster
        position="bottom-right"
        closeButton
        theme="light"
        toastOptions={{
          classNames: {
            toast: '!rounded-control !border-line !bg-ink !text-white',
            description: '!text-white/90',
          },
        }}
      />
    </QueryClientProvider>
  );
}
