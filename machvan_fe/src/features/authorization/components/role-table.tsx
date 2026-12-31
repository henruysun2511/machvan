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
import type { Role } from '../types/authorization.types';
interface RoleTableProps {
  items: Role[];
  canWrite: boolean;
  canAssign: boolean;
  canDelete: boolean;
  onEdit: (role: Role) => void;
  onAssign: (role: Role) => void;
  onDelete: (role: Role) => void;
}
export function RoleTable({
  items,
  canWrite,
  canAssign,
  canDelete,
  onEdit,
  onAssign,
  onDelete,
}: RoleTableProps) {
  return (
    <Table>
      <TableHeader>
        <tr>
          <TableHead>Mã</TableHead>
          <TableHead>Vai trò</TableHead>
          <TableHead>Trạng thái</TableHead>
          <TableHead>Quyền</TableHead>
          <TableHead>Thao tác</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        {items.map((r) => (
          <TableRow key={r.id}>
            <TableCell className="font-mono">{r.code}</TableCell>
            <TableCell>
              {r.name}
              <span className="block text-xs text-muted">
                {r.is_default ? 'Mặc định' : r.is_system ? 'Hệ thống' : r.description}
              </span>
            </TableCell>
            <TableCell>
              <Badge tone={r.is_active ? 'success' : 'neutral'}>
                {r.is_active ? 'Hoạt động' : 'Vô hiệu hóa'}
              </Badge>
            </TableCell>
            <TableCell>{r.permission_ids.length}</TableCell>
            <TableCell>
              <div className="flex flex-wrap gap-2">
                {canWrite && (
                  <Button size="sm" variant="secondary" onClick={() => onEdit(r)}>
                    Sửa
                  </Button>
                )}
                {canAssign && (
                  <Button size="sm" variant="secondary" onClick={() => onAssign(r)}>
                    Phân quyền
                  </Button>
                )}
                {canDelete && !r.is_system && !r.is_default && (
                  <Button size="sm" variant="ghost" onClick={() => onDelete(r)}>
                    Xóa
                  </Button>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
