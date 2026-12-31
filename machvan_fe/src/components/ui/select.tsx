import type { SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { fieldBase } from './field-styles';
export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(fieldBase, className)} {...props} />;
}
