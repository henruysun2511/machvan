'use client';

import { Fragment, useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { ROUTES } from '@/constants/routes';
import { useAuthStore } from '../store/use-auth-store';
import { initSession } from '../utils/refresh-session';

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const status = useAuthStore((s) => s.status);
  const revision = useAuthStore((s) => s.revision);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace(ROUTES.LOGIN);
    }
  }, [status, router]);

  if (status === 'error') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-4 text-center">
        <p className="text-sm text-slate-600">
          Không thể kết nối máy chủ để khôi phục phiên đăng nhập.
        </p>
        <Button onClick={() => void initSession()}>Thử lại</Button>
      </div>
    );
  }

  if (status !== 'authenticated') {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        Đang kiểm tra phiên đăng nhập...
      </div>
    );
  }

  return <Fragment key={revision}>{children}</Fragment>;
}
