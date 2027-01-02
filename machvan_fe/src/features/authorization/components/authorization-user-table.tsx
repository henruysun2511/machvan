'use client';
import { ShieldCheck } from 'lucide-react';
import {
  Badge,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tooltip,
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
          <TableHead className="text-right">Thao tác</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        {items.map((u) => {
          const roleText = roles
            ? u.role_ids.map((id) => roles.find((r) => r.id === id)?.name ?? id).join(', ')
            : `${u.role_ids.length} vai trò`;

          return (
            <TableRow key={u.id}>
              <TableCell className="font-medium text-ink">{u.email}</TableCell>
              <TableCell>
                <Badge tone={u.is_active ? 'success' : 'neutral'}>
                  {u.is_active ? 'Hoạt động' : 'Vô hiệu hóa'}
                </Badge>
              </TableCell>
              <TableCell className={roleText ? 'text-ink' : 'text-muted'}>
                {roleText || 'Chưa gán'}
              </TableCell>
              <TableCell className="text-right">
                {canAssign && (
                  <Tooltip content="Gán vai trò" align="right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onAssign(u)}
                      aria-label="Gán vai trò"
                    >
                      <ShieldCheck className="size-4" />
                    </Button>
                  </Tooltip>
                )}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
