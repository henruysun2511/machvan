import { z } from 'zod';
export const roleFormSchema = z.object({
  code: z
    .string()
    .trim()
    .min(2, 'Mã vai trò tối thiểu 2 ký tự')
    .max(64)
    .regex(/^[a-z][a-z0-9_-]+$/, 'Mã chỉ gồm chữ thường, số, gạch ngang hoặc gạch dưới'),
  name: z
    .string()
    .trim()
    .min(1, 'Tên vai trò không được để trống')
    .max(120, 'Tên vai trò tối đa 120 ký tự'),
  description: z.string().trim().max(500, 'Mô tả tối đa 500 ký tự'),
  is_active: z.boolean(),
});
export type RoleFormValues = z.infer<typeof roleFormSchema>;
