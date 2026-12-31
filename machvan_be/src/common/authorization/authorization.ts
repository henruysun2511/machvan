export enum Role {
  ADMIN = 'admin',
  QUANTRI = 'quantri',
  PM = 'pm',
  QC = 'qc',
  EDITOR = 'editor',
}
export enum Permission {
  PRODUCT_READ = 'products:read',
  PRODUCT_WRITE = 'products:write',
}
// Preserve existing owner-scoped sample CRUD for all five roles.
// New business modules must define their own explicitly approved permissions.
const productPermissions = [Permission.PRODUCT_READ, Permission.PRODUCT_WRITE] as const;
export const ROLE_PERMISSIONS: Readonly<Record<Role, readonly Permission[]>> = {
  [Role.ADMIN]: productPermissions,
  [Role.QUANTRI]: productPermissions,
  [Role.PM]: productPermissions,
  [Role.QC]: productPermissions,
  [Role.EDITOR]: productPermissions,
};
