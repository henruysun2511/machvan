import Image from 'next/image';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { Brand } from '@/components/layout/brand';
import { Button, buttonBase, buttonVariants } from '@/components/ui';
export function SpecialPage({ kind, onRetry }: { kind: '404' | '500'; onRetry?: () => void }) {
  const missing = kind === '404';
  return (
    <div className={missing ? 'mv-special mv-special-404' : 'mv-special mv-special-500'}>
      <header className="flex items-center justify-between gap-3 px-2 py-5">
        <Brand />
        <Link className="font-semibold text-primary-dark" href={ROUTES.HOME}>
          Trang chủ
        </Link>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-2 pb-14 text-center">
        {missing ? (
          <div className="mv-error-number" aria-hidden="true">
            <span>4</span>
            <Image src="/illustrations/not-found.svg" alt="" width={256} height={320} unoptimized />
            <span>4</span>
          </div>
        ) : (
          <Image
            src="/illustrations/server-error.svg"
            alt=""
            width={560}
            height={361}
            unoptimized
            className="h-auto w-full max-w-[560px]"
          />
        )}
        <h1 className="mt-7 text-3xl font-extrabold">
          {missing ? 'Không tìm thấy trang' : 'Hệ thống đang gặp sự cố'}
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
          {missing
            ? 'Đường dẫn không tồn tại hoặc đã được thay đổi. Bạn có thể quay về trang quản trị để tiếp tục.'
            : 'Đã xảy ra lỗi ngoài dự kiến. Vui lòng thử lại sau ít phút.'}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {onRetry && <Button onClick={onRetry}>Thử lại</Button>}
          <Link
            href={ROUTES.ADMIN}
            className={
              buttonBase + ' ' + buttonVariants[missing ? 'primary' : 'outline'] + ' min-h-12 px-6'
            }
          >
            Về trang quản trị
          </Link>
        </div>
      </main>
    </div>
  );
}
