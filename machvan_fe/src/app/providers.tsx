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
            toast: '!rounded-control !border-line !bg-surface !text-ink !shadow-lg',
            success: '!bg-success-soft !text-success !border-success/20',
            error: '!bg-danger-soft !text-danger !border-danger/20',
            warning: '!bg-warning-soft !text-warning !border-warning/20',
            info: '!bg-folder-pale !text-primary-dark !border-primary/20',
            description: '!text-current !opacity-85',
            closeButton: '!bg-white !text-ink !border-line',
          },
        }}
      />
    </QueryClientProvider>
  );
}
