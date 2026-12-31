import { Permission } from '@/constants/permissions';
import { PermissionGuard } from '@/features/auth/components/permission-guard';
import { UsersView } from '@/features/rbac/components/rbac-views';
export default function UsersPage() {
  return (
    <PermissionGuard permission={Permission.USER_READ}>
      <UsersView />
    </PermissionGuard>
  );
}
