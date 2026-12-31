import { ROUTES } from '@/constants/routes';
// Keep existing product route visible to all authenticated users; future modules add explicit permissions.
export const navigation = [{ href: ROUTES.PRODUCTS, label: 'Sản phẩm' }] as const;
