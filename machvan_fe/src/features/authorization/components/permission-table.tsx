'use client';
import { Box, KeyRound, Layers, ShieldCheck, Users } from 'lucide-react';
import {
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui';
import { PERMISSION_MODULE_LABELS } from '../constants/authorization.constant';
import type { PermissionItem } from '../types/authorization.types';

const MODULE_ICONS: Record<string, typeof Box> = {
  products: Box,
  roles: ShieldCheck,
  permissions: KeyRound,
  users: Users,
};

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
        {items.map((p) => {
          const ModuleIcon = MODULE_ICONS[p.module] ?? Layers;
          return (
            <TableRow key={p.id}>
              <TableCell className="font-medium text-ink">
                <span className="inline-flex items-center gap-2">
                  <ModuleIcon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {PERMISSION_MODULE_LABELS[p.module] ?? p.module}
                </span>
              </TableCell>
              <TableCell className="font-mono text-xs font-medium text-ink">{p.code}</TableCell>
              <TableCell className="text-ink">{p.name}</TableCell>
              <TableCell>
                <Badge tone={p.is_privileged ? 'warning' : 'info'}>
                  {p.is_privileged ? 'Quản trị' : 'Nghiệp vụ'}
                </Badge>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
