import { Permission } from '@/constants/permissions';
import { PermissionGuard, UsersView } from '@/features/authorization';
export default function UsersPage() {
  return (
    <PermissionGuard permission={Permission.USER_READ}>
      <UsersView />
    </PermissionGuard>
  );
}
