import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';
export function Stepper({ steps, current }: { steps: readonly string[]; current: number }) {
  return (
    <ol className="flex flex-wrap gap-3" aria-label="Tiến độ các bước">
      {steps.map((step, index) => (
        <li
          key={step}
          aria-current={index === current ? 'step' : undefined}
          className="flex items-center gap-2 text-sm font-semibold text-muted"
        >
          <span
            className={cn(
              'grid size-8 shrink-0 place-items-center rounded-full bg-soft',
              index <= current && 'bg-primary text-white',
            )}
          >
            {index < current ? <Check className="size-4" aria-hidden="true" /> : index + 1}
          </span>
          {step}
        </li>
      ))}
    </ol>
  );
}
