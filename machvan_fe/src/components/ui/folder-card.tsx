import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
type FolderTone = 'blue' | 'pale' | 'warm' | 'pink';
const tones: Record<FolderTone, string> = {
  blue: 'mv-folder-blue',
  pale: '',
  warm: 'mv-folder-warm',
  pink: 'mv-folder-pink',
};
export function FolderCard({
  href,
  title,
  description,
  icon,
  tone = 'pale',
}: {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
  tone?: FolderTone;
}) {
  return (
    <Link href={href} aria-label={title} className={cn('mv-folder', tones[tone])}>
      <div className="mv-folder-face">
        <div className="flex items-start justify-between gap-3">
          {icon}
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-extrabold">{title}</h2>
          <p className="mt-1 text-sm">{description}</p>
        </div>
      </div>
    </Link>
  );
}
