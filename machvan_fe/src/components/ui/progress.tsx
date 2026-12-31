import { cn } from '@/lib/cn';
export function Progress({
  value,
  label,
  className,
}: {
  value: number;
  label: string;
  className?: string;
}) {
  const percent = Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex justify-between gap-2 text-xs font-semibold text-muted">
        <span>{label}</span>
        <span>{Math.round(percent)}%</span>
      </div>
      <progress
        aria-label={label}
        max={100}
        value={percent}
        className="mv-progress h-2 w-full overflow-hidden rounded-full bg-soft"
      />
    </div>
  );
}
