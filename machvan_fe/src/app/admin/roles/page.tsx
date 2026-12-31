import { Permission } from '@/constants/permissions';
import { PermissionGuard } from '@/features/auth/components/permission-guard';
import { RolesView } from '@/features/rbac/components/rbac-views';
export default function RolesPage() {
  return (
    <PermissionGuard permission={Permission.ROLE_READ}>
      <RolesView />
    </PermissionGuard>
  );
}
