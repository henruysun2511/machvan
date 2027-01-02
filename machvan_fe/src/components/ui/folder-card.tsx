import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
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
    <Link href={href} aria-label={title} className={cn('group mv-folder', tones[tone])}>
      <div className="mv-folder-face">
        <div>
          <h2 className="text-base leading-snug font-extrabold">{title}</h2>
          <p className="mt-1 text-[13px] leading-snug opacity-85">{description}</p>
        </div>
        <div className="flex items-end justify-between gap-2.5">
          <span className="opacity-90">{icon}</span>
          <ArrowRight
            className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
