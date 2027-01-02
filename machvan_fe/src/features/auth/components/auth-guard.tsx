'use client';

import { Fragment, useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ErrorState, LoadingState } from '@/components/common';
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
      <div className="grid min-h-screen place-items-center p-4">
        <ErrorState
          message="Không thể kết nối máy chủ để khôi phục phiên đăng nhập."
          onRetry={() => void initSession()}
        />
      </div>
    );
  }

  if (status !== 'authenticated') {
    return (
      <LoadingState
        variant="page"
        message="Đang kiểm tra phiên đăng nhập"
        description="Hệ thống đang xác thực tài khoản và chuẩn bị không gian làm việc của bạn…"
      />
    );
  }

  return <Fragment key={revision}>{children}</Fragment>;
}
