'use client';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui';
import type { PermissionItem } from '../types/authorization.types';
interface PermissionTableProps {
  items: PermissionItem[];
}
export function PermissionTable({ items }: PermissionTableProps) {
  return (
    <Table>
      <TableHeader>
        <tr>
          <TableHead>Phân hệ</TableHead>
          <TableHead>Mã quyền</TableHead>
          <TableHead>Tên quyền</TableHead>
          <TableHead>Loại</TableHead>
        </tr>
      </TableHeader>
      <TableBody>
        {items.map((p) => (
          <TableRow key={p.id}>
            <TableCell>{p.module}</TableCell>
            <TableCell className="font-mono">{p.code}</TableCell>
            <TableCell>{p.name}</TableCell>
            <TableCell>{p.is_privileged ? 'Quản trị' : 'Nghiệp vụ'}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
