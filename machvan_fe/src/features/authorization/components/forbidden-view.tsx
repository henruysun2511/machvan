'use client';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
export function ForbiddenView({ link = true }: { link?: boolean }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-8">
      <h1 className="text-xl font-semibold">Không có quyền truy cập (403)</h1>
      <p className="mt-2 text-sm text-slate-600">
        Tài khoản chưa được cấp quyền cho chức năng này. Liên hệ quản trị viên để được hỗ trợ.
      </p>
      {link && (
        <Link className="mt-4 inline-block text-sm font-medium text-blue-700" href={ROUTES.ADMIN}>
          Về trang quản trị
        </Link>
      )}
    </section>
  );
}
