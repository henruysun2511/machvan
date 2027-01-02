import { Brand } from '@/components/layout/brand';
import { Skeleton } from '@/components/ui';
import { cn } from '@/lib/cn';

export type LoadingVariant = 'table' | 'inline' | 'page';

const TABLE_ROWS = [
  ['w-[85%]', 'w-[70%]'],
  ['w-[65%]', 'w-[55%]'],
  ['w-[75%]', 'w-[80%]'],
  ['w-[55%]', 'w-[60%]'],
  ['w-[80%]', 'w-[65%]'],
] as const;

const COMPACT_BARS = ['w-2/5', 'w-full', 'w-[85%]', 'w-[65%]'] as const;

export interface LoadingStateProps {
  message?: string;
  description?: string;
  variant?: LoadingVariant;
  className?: string;
}

function MachVanLoaderArt() {
  return (
    <svg
      width={240}
      height={260}
      className="h-auto w-60 max-w-[60vw] overflow-visible"
      viewBox="0 -4 120 130"
      aria-hidden="true"
    >
      <ellipse cx="60" cy="120" rx="46" ry="5" fill="#d3ddee" />
      <path d="M16 66L60 46l44 20-44 20z" fill="#0d2f66" />
      <g className="mv-sheet-drop">
        <rect
          x="44"
          y="8"
          width="32"
          height="42"
          rx="3"
          fill="#ffffff"
          stroke="#2163c6"
          strokeWidth="2.5"
        />
        <path
          d="M50 24v-9l4.5 5L59 15v9"
          fill="none"
          stroke="#2163c6"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M50 30h20M50 37h20M50 43h12"
          stroke="#8fb4ee"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      <g className="mv-sheet-drop mv-sheet-drop-2">
        <rect
          x="44"
          y="8"
          width="32"
          height="42"
          rx="3"
          fill="#ffffff"
          stroke="#2163c6"
          strokeWidth="2.5"
        />
        <path d="M50 19h13" stroke="#2163c6" strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M50 30h20M50 37h20M50 43h12"
          stroke="#8fb4ee"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      <g className="mv-sheet-drop mv-sheet-drop-3">
        <rect
          x="44"
          y="8"
          width="32"
          height="42"
          rx="3"
          fill="#ffffff"
          stroke="#2163c6"
          strokeWidth="2.5"
        />
        <path d="M50 19h13" stroke="#2163c6" strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M50 30h20M50 37h20M50 43h12"
          stroke="#8fb4ee"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      <path d="M16 66l44 20v30L16 96z" fill="#12438f" />
      <path d="M60 86l44-20v30l-44 20z" fill="#2163c6" />
      <path d="M72 90l20-9v10l-20 9z" fill="#ffffff" />
      <path
        d="M16 66l44 20 44-20"
        fill="none"
        stroke="#f28c28"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <g fill="#f28c28">
        <rect className="mv-px" x="90" y="44" width="9" height="9" rx="2" />
        <rect className="mv-px mv-px-2" x="101" y="36" width="6" height="6" rx="1.5" />
        <rect className="mv-px mv-px-3" x="16" y="42" width="7" height="7" rx="1.5" />
      </g>
    </svg>
  );
}

export function LoadingState({
  message = 'Đang mở kho tài liệu',
  description = 'Vui lòng chờ trong giây lát.',
  variant = 'table',
  className,
}: LoadingStateProps) {
  if (variant === 'page') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          'mv-special mv-special-404 items-center justify-center px-4 py-6 text-center',
          className,
        )}
      >
        <div className="mb-6">
          <Brand />
        </div>
        <MachVanLoaderArt />
        <h1 className="mt-5 text-[clamp(20px,4vw,26px)] font-extrabold">{message}</h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{description}</p>
        <div
          aria-hidden="true"
          className="mt-5 h-2 w-60 max-w-[70vw] overflow-hidden rounded-full bg-[#d9e4f7]"
        >
          <div className="mv-progress-indeterminate h-full w-2/5 rounded-full bg-primary" />
        </div>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div role="status" aria-live="polite" className={cn('space-y-3 py-2', className)}>
        <p className="flex items-center gap-2.5 text-sm text-muted">
          <span className="mv-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {message}
        </p>
        <div aria-hidden="true" className="space-y-3">
          {COMPACT_BARS.map((width, index) => (
            <Skeleton key={index} className={width} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div role="status" aria-live="polite" aria-busy="true" className={cn('p-5', className)}>
      <span className="sr-only">{message}</span>
      <div aria-hidden="true">
        <Skeleton className="mb-4 w-[180px]" />
        {TABLE_ROWS.map(([col1, col2], index) => (
          <div
            key={index}
            className="grid grid-cols-[36px_1fr_60px] items-center gap-4 border-t border-soft py-3.5 sm:grid-cols-[36px_2fr_1fr_1fr]"
          >
            <Skeleton className="size-9 rounded-[10px]" />
            <Skeleton className={col1} />
            <Skeleton className={col2} />
            <Skeleton className="hidden w-[70%] sm:block" />
          </div>
        ))}
      </div>
    </div>
  );
}
