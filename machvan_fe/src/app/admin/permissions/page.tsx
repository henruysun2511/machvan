import { Permission } from '@/constants/permissions';
import { PermissionGuard } from '@/features/auth/components/permission-guard';
import { PermissionsView } from '@/features/rbac/components/rbac-views';
export default function PermissionsPage() {
  return (
    <PermissionGuard permission={Permission.PERMISSION_READ}>
      <PermissionsView />
    </PermissionGuard>
  );
}
