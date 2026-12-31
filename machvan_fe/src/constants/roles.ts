export const ROLES = ['admin', 'quantri', 'pm', 'qc', 'editor'] as const;
export type Role = (typeof ROLES)[number];
