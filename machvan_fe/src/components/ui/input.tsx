import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { fieldBase } from './field-styles';
export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldBase, className)} {...props} />;
}
