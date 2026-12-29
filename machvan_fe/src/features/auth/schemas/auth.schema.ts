import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Email không hợp lệ')
    .max(254, 'Email tối đa 254 ký tự'),
  password: z
    .string()
    .min(1, 'Vui lòng nhập mật khẩu')
    .max(256, 'Mật khẩu tối đa 256 ký tự'),
});

export type LoginInput = z.infer<typeof loginSchema>;
