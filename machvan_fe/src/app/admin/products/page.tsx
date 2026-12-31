import { PermissionGuard } from '@/features/authorization/components/permission-guard';
import { Permission } from '@/constants/permissions';
import { ProductsView } from '@/features/products';

export default function ProductsPage() {
  return (
    <PermissionGuard permission={Permission.PRODUCT_READ}>
      <ProductsView />
    </PermissionGuard>
  );
}
