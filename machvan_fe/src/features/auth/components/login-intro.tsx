import { Archive, ShieldCheck, ScanLine } from 'lucide-react';
import { Brand } from '@/components/layout/brand';
import { LoginIllustration } from './login-illustration';
export function LoginIntro() {
  return (
    <section className="mv-login-intro">
      <Brand className="mb-7 text-white" />
      <h1 className="text-[clamp(28px,3.3vw,38px)] leading-tight font-extrabold tracking-tight">
        Từ tài liệu giấy
        <br />
        đến giá trị số.
      </h1>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/90">
        Nền tảng quản lý số hóa và vòng đời tài liệu lưu trữ.
      </p>
      <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
        {[
          { Icon: Archive, label: 'Quản lý số hóa' },
          { Icon: ScanLine, label: 'OCR & AI' },
          { Icon: ShieldCheck, label: 'Bảo quản & truy vết' },
        ].map(({ Icon, label }) => {
          return (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-2 py-1.5"
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </span>
          );
        })}
      </div>
      <LoginIllustration />
    </section>
  );
}
