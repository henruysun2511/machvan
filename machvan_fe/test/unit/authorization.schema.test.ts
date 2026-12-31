import { describe, expect, it } from 'vitest';
import { roleFormSchema } from '@/features/authorization/schemas/role.schema';
import {
  permissionAssignmentSchema,
  roleAssignmentSchema,
} from '@/features/authorization/schemas/authorization-assignment.schema';

describe('RBAC schemas', () => {
  it('normalizes valid form values and rejects invalid role codes', () => {
    const input = { code: ' reader ', name: ' Reader ', description: ' Test ', is_active: true };
    expect(roleFormSchema.parse(input)).toEqual({
      code: 'reader',
      name: 'Reader',
      description: 'Test',
      is_active: true,
    });
    expect(roleFormSchema.safeParse({ ...input, code: 'UPPER CASE' }).success).toBe(false);
    expect(roleFormSchema.safeParse({ ...input, name: '  ' }).success).toBe(false);
  });
  it('validates assignment UUIDs, rejects duplicates and allows revocation', () => {
    const id = '11111111-1111-4111-8111-111111111111';
    expect(permissionAssignmentSchema.safeParse({ permission_ids: [id, id] }).success).toBe(false);
    expect(roleAssignmentSchema.safeParse({ role_ids: ['not-uuid'] }).success).toBe(false);
    expect(roleAssignmentSchema.parse({ role_ids: [] })).toEqual({ role_ids: [] });
  });
});
