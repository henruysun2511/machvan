import { Permission } from '@/constants/permissions';
import { PermissionGuard, RolesView } from '@/features/authorization';
export default function RolesPage() {
  return (
    <PermissionGuard permission={Permission.ROLE_READ}>
      <RolesView />
    </PermissionGuard>
  );
}
