import { Permission } from '@/constants/permissions';
import { PermissionGuard, PermissionsView } from '@/features/authorization';
export default function PermissionsPage() {
  return (
    <PermissionGuard permission={Permission.PERMISSION_READ}>
      <PermissionsView />
    </PermissionGuard>
  );
}
