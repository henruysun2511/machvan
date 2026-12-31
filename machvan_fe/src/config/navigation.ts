import { ROUTES } from '@/constants/routes';
import { Permission } from '@/constants/permissions';
export const navigation = [
  { href: ROUTES.PRODUCTS, label: 'Sản phẩm', permission: Permission.PRODUCT_READ },
  { href: ROUTES.ROLES, label: 'Vai trò', permission: Permission.ROLE_READ },
  { href: ROUTES.PERMISSIONS, label: 'Danh mục quyền', permission: Permission.PERMISSION_READ },
  { href: ROUTES.USERS, label: 'Tài khoản', permission: Permission.USER_READ },
] as const;
