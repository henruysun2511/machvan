import Image from 'next/image';
import { cn } from '@/lib/cn';
export function Brand({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-xl font-extrabold text-primary',
        className,
      )}
    >
      <Image src="/brand/machvan-logo.svg" width={44} height={44} alt="" unoptimized />
      <span>
        Mạch <span className="text-accent">Văn</span>
      </span>
    </span>
  );
}
