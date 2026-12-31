import Image from 'next/image';
import type { ReactNode } from 'react';
interface StatePanelProps {
  illustration: string;
  title: string;
  message?: string;
  action?: ReactNode;
  role?: 'status' | 'alert';
}
export function StatePanel({ illustration, title, message, action, role }: StatePanelProps) {
  return (
    <div
      role={role}
      className="grid justify-items-center gap-2 bg-linear-to-b from-canvas to-white px-5 py-7 text-center"
    >
      <Image
        src={'/illustrations/' + illustration + '.svg'}
        width={240}
        height={160}
        alt=""
        unoptimized
        className="h-auto w-48 sm:w-60"
      />
      <p className="font-bold text-ink">{title}</p>
      {message && <p className="max-w-sm text-sm text-muted">{message}</p>}
      {action}
    </div>
  );
}
