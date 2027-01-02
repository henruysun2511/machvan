import { ROUTES } from '@/constants/routes';
import { Permission } from '@/constants/permissions';

export const navigationGroups = [
  {
    id: 'products',
    href: ROUTES.CATALOG,
    label: 'Sản phẩm',
    icon: 'box',
  },
  {
    id: 'system',
    href: ROUTES.SYSTEM,
    label: 'Hệ thống',
    icon: 'settings',
  },
] as const;

export const navigation = [
  {
    href: ROUTES.PRODUCTS,
    label: 'Danh sách sản phẩm',
    permission: Permission.PRODUCT_READ,
    group: 'products',
    description: 'Quản lý danh sách sản phẩm',
    icon: 'box',
    tone: 'blue',
  },
  {
    href: ROUTES.ROLES,
    label: 'Vai trò',
    permission: Permission.ROLE_READ,
    group: 'system',
    description: 'Quản lý vai trò và tập quyền',
    icon: 'shield',
    tone: 'blue',
  },
  {
    href: ROUTES.PERMISSIONS,
    label: 'Danh mục quyền',
    permission: Permission.PERMISSION_READ,
    group: 'system',
    description: 'Danh mục quyền của các chức năng',
    icon: 'key',
    tone: 'pale',
  },
  {
    href: ROUTES.USERS,
    label: 'Tài khoản',
    permission: Permission.USER_READ,
    group: 'system',
    description: 'Quản lý phân quyền tài khoản',
    icon: 'users',
    tone: 'warm',
  },
] as const;

export type NavigationGroup = (typeof navigationGroups)[number];
export type NavigationItem = (typeof navigation)[number];
