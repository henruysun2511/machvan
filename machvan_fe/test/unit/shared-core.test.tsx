import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FormField, Input } from '@/components/ui';
import { applyFormApiError } from '@/lib/form-error';
import { ApiError } from '@/lib/api-error';

describe('Shared core quality', () => {
  it('only reads environment variables in config', () => {
    const root = join(process.cwd(), 'src');
    const walk = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const path = join(dir, e.name);
        return e.isDirectory() ? walk(path) : /\.tsx?$/.test(path) ? [path] : [];
      });
    const violations = walk(root).filter(
      (path) =>
        !path.startsWith(join(root, 'config') + '/') &&
        /\bprocess\s*\.\s*env\b/.test(readFileSync(path, 'utf8')),
    );
    expect(violations).toEqual([]);
  });
  it('maps only known form errors', () => {
    const setError = vi.fn();
    applyFormApiError<{ name: string }>(
      new ApiError('Invalid', 400, 'VALIDATION_ERROR', {
        name: ['Required'],
        unwanted: ['Ignored'],
      }),
      setError,
      ['name'],
    );
    expect(setError).toHaveBeenCalledWith('name', { type: 'server', message: 'Required' });
    expect(setError).toHaveBeenCalledWith('root', { type: 'server', message: 'Invalid' });
    expect(setError).not.toHaveBeenCalledWith('unwanted', expect.anything());
  });
  it('links the input with label and error for assistive technology', () => {
    render(
      <FormField label="Tên" error="Bắt buộc">
        <Input />
      </FormField>,
    );
    const input = screen.getByLabelText('Tên');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Bắt buộc');
  });
});
