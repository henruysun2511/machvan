import { describe, expect, it } from 'vitest';
import { productFormSchema } from '@/features/products';

describe('productFormSchema', () => {
  it('normalizes sku to uppercase and parses valid input', () => {
    const parsed = productFormSchema.parse({
      sku: '  pen-001 ',
      name: '  Bút bi xanh ',
      price_vnd: '15000',
      stock: '10',
      status: 'active',
      is_featured: false,
    });

    expect(parsed.sku).toBe('PEN-001');
    expect(parsed.name).toBe('Bút bi xanh');
    expect(parsed.stock).toBe(10);
  });

  it('rejects invalid sku or leading-zero price_vnd', () => {
    const res = productFormSchema.safeParse({
      sku: 'bút 01',
      name: 'Bút',
      price_vnd: '01500',
      stock: 0,
      status: 'draft',
      is_featured: false,
    });

    expect(res.success).toBe(false);
    if (!res.success) {
      const fields = res.error.issues.map((i) => i.path[0]);
      expect(fields).toContain('sku');
      expect(fields).toContain('price_vnd');
    }
  });
});
