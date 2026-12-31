import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}
type FieldProps = {
  id?: string;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
  'aria-required'?: boolean;
};
export function FormField({ label, error, required, className, children }: FormFieldProps) {
  const generatedId = useId();
  const field = isValidElement(children) ? (children as ReactElement<FieldProps>) : null;
  const id = field?.props.id ?? generatedId;
  const errorId = `${id}-error`;
  return (
    <div className={cn(className)}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-slate-700">
        {label}
        {required ? ' *' : ''}
      </label>
      {field
        ? cloneElement(field, {
            id,
            'aria-invalid': Boolean(error),
            'aria-required': required,
            'aria-describedby':
              [field.props['aria-describedby'], error && errorId].filter(Boolean).join(' ') ||
              undefined,
          })
        : children}
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
