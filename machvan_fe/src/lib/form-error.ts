import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { toApiError } from './api-error';

export function applyFormApiError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
) {
  const failure = toApiError(error);
  for (const field of fields) {
    const message = failure.fieldErrors?.[field]?.[0];
    if (message) setError(field, { type: 'server', message });
  }
  setError('root', { type: 'server', message: failure.message });
}
