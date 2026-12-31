'use client';
import {
  Badge,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui';
import type { Role, AuthorizationUser } from '../types/authorization.types';
interface AuthorizationUserTableProps {
  items: AuthorizationUser[];
  roles?: Role[];
  canAssign: boolean;
  onAssign: (user: AuthorizationUser) => void;
}
export function AuthorizationUserTable({
  items,
  roles,
  canAssign,
  onAssign,
}: AuthorizationUserTableProps) {
  return (
    <Table>
      <TableHeader>
        <tr>
          <TableHead>Email</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead>Vai trò</TableHead>
          <TableHead>Thao tác</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        {items.map((u) => (
          <TableRow key={u.id}>
            <TableCell>{u.email}</TableCell>
            <TableCell>
              <Badge tone={u.is_active ? 'success' : 'neutral'}>
                {u.is_active ? 'Hoạt động' : 'Vô hiệu hóa'}
              </Badge>
            </TableCell>
            <TableCell>
              {roles
                ? u.role_ids.map((id) => roles.find((r) => r.id === id)?.name ?? id).join(', ') ||
                  'Chưa gán'
                : u.role_ids.length + ' vai trò'}
            </TableCell>
            <TableCell>
              {canAssign && (
                <Button size="sm" variant="secondary" onClick={() => onAssign(u)}>
                  Gán vai trò
                </Button>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
