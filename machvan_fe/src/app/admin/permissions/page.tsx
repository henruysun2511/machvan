import { Permission } from '@/constants/permissions';
import { PermissionGuard } from '@/features/authorization/components/permission-guard';
import { PermissionsView } from '@/features/authorization';
export default function PermissionsPage() {
  return (
    <PermissionGuard permission={Permission.PERMISSION_READ}>
      <PermissionsView />
    </PermissionGuard>
  );
}
