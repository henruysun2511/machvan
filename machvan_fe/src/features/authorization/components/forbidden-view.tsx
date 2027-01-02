'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Brand } from '@/components/layout/brand';
import { buttonBase, buttonVariants } from '@/components/ui';
import { ROUTES } from '@/constants/routes';

export function ForbiddenView({ link = true }: { link?: boolean }) {
  return (
    <div role="alert" className="mv-special mv-special-404 fixed inset-0 z-50 overflow-y-auto">
      <header className="flex items-center justify-between gap-3 px-2 py-5">
        <Brand />
        {link && (
          <Link className="font-semibold text-primary-dark" href={ROUTES.ADMIN}>
            Trang chủ
          </Link>
        )}
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-2 pb-14 text-center">
        <Image
          src="/illustrations/forbidden.svg"
          width={240}
          height={160}
          alt=""
          unoptimized
          className="h-auto w-56 sm:w-64"
        />
        <h1 className="mt-6 text-3xl font-extrabold">Không có quyền truy cập (403)</h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
          Tài khoản chưa được cấp quyền cho chức năng này. Liên hệ quản trị viên để được hỗ trợ.
        </p>
        {link && (
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={ROUTES.ADMIN}
              className={buttonBase + ' ' + buttonVariants.primary + ' min-h-12 px-6'}
            >
              Về trang quản trị
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
