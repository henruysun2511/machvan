import { z } from 'zod';

const SKU_REGEX = /^[A-Z0-9][A-Z0-9_-]{0,63}$/;
const PRICE_VND_REGEX = /^(0|[1-9]\d{0,14})$/;

export const productFormSchema = z.object({
  sku: z
    .string()
    .trim()
    .transform((v) => v.toUpperCase())
    .refine((v) => SKU_REGEX.test(v), {
      message:
        'SKU dài 1–64 ký tự, chỉ gồm chữ không dấu, số, gạch ngang hoặc gạch dưới',
    }),
  name: z
    .string()
    .trim()
    .min(1, 'Tên sản phẩm không được để trống')
    .max(150, 'Tên sản phẩm tối đa 150 ký tự'),
  description: z
    .string()
    .trim()
    .max(2000, 'Mô tả tối đa 2000 ký tự')
    .optional()
    .or(z.literal('')),
  category: z
    .string()
    .trim()
    .max(100, 'Danh mục tối đa 100 ký tự')
    .optional()
    .or(z.literal('')),
  price_vnd: z
    .string()
    .trim()
    .refine((v) => PRICE_VND_REGEX.test(v), {
      message:
        'Giá VND phải là số nguyên không âm, tối đa 15 chữ số, không có số 0 thừa ở đầu',
    }),
  stock: z.coerce
    .number()
    .int('Tồn kho phải là số nguyên')
    .min(0, 'Tồn kho không được âm')
    .max(2147483647, 'Tồn kho vượt giới hạn'),
  status: z.enum(['draft', 'active', 'archived']),
  is_featured: z.boolean(),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
