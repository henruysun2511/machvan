'use client';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { StatePanel } from '@/components/common/state-panel';
import { buttonBase, buttonVariants } from '@/components/ui';
export function ForbiddenView({ link = true }: { link?: boolean }) {
  return (
    <section className="overflow-hidden rounded-panel border border-line">
      <h1 className="bg-canvas px-5 pt-6 text-center text-xl font-extrabold text-primary-dark">
        Không có quyền truy cập (403)
      </h1>
      <StatePanel
        illustration="forbidden"
        title="Chức năng bị hạn chế"
        message="Tài khoản chưa được cấp quyền cho chức năng này. Liên hệ quản trị viên để được hỗ trợ."
        action={
          link && (
            <Link
              href={ROUTES.ADMIN}
              className={buttonBase + ' ' + buttonVariants.secondary + ' min-h-11 px-4'}
            >
              Về trang quản trị
            </Link>
          )
        }
      />
    </section>
  );
}
