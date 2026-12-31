import { z } from 'zod';
export const permissionAssignmentSchema = z.object({
  permission_ids: z
    .array(z.uuid())
    .max(1000, 'Tối đa 1000 quyền')
    .refine((ids) => new Set(ids).size === ids.length, 'Quyền không được trùng'),
});
export const roleAssignmentSchema = z.object({
  role_ids: z
    .array(z.uuid())
    .max(100, 'Tối đa 100 vai trò')
    .refine((ids) => new Set(ids).size === ids.length, 'Vai trò không được trùng'),
});
export type PermissionAssignmentValues = z.infer<typeof permissionAssignmentSchema>;
export type RoleAssignmentValues = z.infer<typeof roleAssignmentSchema>;
