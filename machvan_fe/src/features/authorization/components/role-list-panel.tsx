'use client';
import { Search } from 'lucide-react';
import { Badge, Card, Input } from '@/components/ui';
import { cn } from '@/lib/cn';
import type { Role } from '../types/authorization.types';

interface RoleListPanelProps {
  roles: readonly Role[];
  selectedId: string | null;
  totalPermissions?: number;
  search: string;
  onSearchChange: (value: string) => void;
  onSelect: (id: string) => void;
}

function roleInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toLocaleUpperCase('vi');
  return (words[0][0] + words[1][0]).toLocaleUpperCase('vi');
}

export function RoleListPanel({
  roles,
  selectedId,
  totalPermissions,
  search,
  onSearchChange,
  onSelect,
}: RoleListPanelProps) {
  const query = search.trim().toLocaleLowerCase('vi');
  const filtered = query
    ? roles.filter(
        (role) =>
          role.name.toLocaleLowerCase('vi').includes(query) ||
          role.code.toLocaleLowerCase('vi').includes(query),
      )
    : roles;

  const segmentTotal = Math.max(1, totalPermissions ?? 9);

  return (
    <Card className="space-y-3.5 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-extrabold text-ink">Vai trò</h2>
        <span className="text-xs font-semibold text-muted">{roles.length}</span>
      </div>

      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <Input
          aria-label="Tìm vai trò"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Tìm vai trò..."
          className="min-h-10 pl-9 text-xs"
        />
      </div>

      <div className="space-y-1.5" role="listbox" aria-label="Danh sách vai trò">
        {filtered.length === 0 ? (
          <p className="py-4 text-center text-xs text-muted">Không tìm thấy vai trò phù hợp.</p>
        ) : (
          filtered.map((role) => {
            const active = role.id === selectedId;
            const count = role.permission_ids.length;
            const filledCount =
              totalPermissions && totalPermissions > 0
                ? Math.min(segmentTotal, count)
                : Math.min(segmentTotal, count);

            return (
              <button
                key={role.id}
                type="button"
                role="option"
                aria-selected={active}
                title={`${role.name} (${count}${totalPermissions !== undefined ? `/${totalPermissions}` : ''} quyền)`}
                onClick={() => onSelect(role.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors',
                  active ? 'bg-primary-dark text-white' : 'bg-white text-ink hover:bg-canvas/80',
                )}
              >
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-[10px_16px_14px_10px] bg-folder-pale text-xs font-extrabold text-primary-dark"
                >
                  {roleInitials(role.name)}
                </span>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold">{role.name}</span>
                    {!role.is_active && (
                      <Badge tone={active ? 'warning' : 'neutral'}>Ẩn</Badge>
                    )}
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex items-center gap-1"
                  >
                    {Array.from({ length: segmentTotal }, (_, index) => {
                      const filled = index < filledCount;
                      return (
                        <span
                          key={index}
                          className={cn(
                            'h-1 flex-1 rounded-full',
                            filled ? 'bg-primary' : 'bg-folder-pale',
                          )}
                        />
                      );
                    })}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </Card>
  );
}
