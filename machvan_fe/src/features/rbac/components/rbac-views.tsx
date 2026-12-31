'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  Button,
  Dialog,
  Input,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui';
import { EmptyState, ErrorState, LoadingState, PageHeader, Pagination } from '@/components/common';
import { Permission } from '@/constants/permissions';
import { usePermission } from '@/features/auth/hooks/use-permission';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { syncAuthorization } from '@/features/auth/utils/sync-authorization';
import { extractErrorMessage } from '@/lib/api-error';
import type { PaginatedResponse } from '@/types/api.types';
import { rbacService } from '../services/rbac.service';
import type { Role, PermissionItem, RbacUser } from '../types/rbac.types';

function usePage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  return {
    page,
    setPage,
    search,
    setSearch: (s: string) => {
      setSearch(s);
      setPage(1);
    },
  };
}
function Listing<T>({
  data,
  loading,
  error,
  fetching,
  filter,
  children,
}: {
  data?: PaginatedResponse<T>;
  loading: boolean;
  error: boolean;
  fetching: boolean;
  filter: ReturnType<typeof usePage>;
  children: ReactNode;
}) {
  return (
    <div className="space-y-4">
      <Input
        aria-label="Tìm kiếm"
        placeholder="Tìm kiếm..."
        value={filter.search}
        onChange={(e) => filter.setSearch(e.target.value)}
      />
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <LoadingState message="Đang tải dữ liệu..." />
        ) : error ? (
          <ErrorState message="Không thể tải dữ liệu." />
        ) : !data?.items.length ? (
          <EmptyState message="Không có kết quả." />
        ) : (
          children
        )}
        {data && (
          <Pagination
            page={data.pagination.page}
            totalPages={data.pagination.total_pages}
            total={data.pagination.total}
            hasPrevious={data.pagination.has_previous}
            hasNext={data.pagination.has_next}
            isFetching={fetching}
            itemLabel="bản ghi"
            onPageChange={filter.setPage}
          />
        )}
      </section>
    </div>
  );
}
function useSave(onClose: () => void) {
  const client = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return {
    busy,
    error,
    submit: async (action: () => Promise<unknown>) => {
      if (busy) return;
      setBusy(true);
      setError('');
      try {
        await action();
        toast.success('Đã lưu thay đổi');
        onClose();
        void client.invalidateQueries({ queryKey: ['rbac'] });
        await syncAuthorization();
      } catch (e) {
        setError(extractErrorMessage(e));
        void client.invalidateQueries({ queryKey: ['rbac'] });
      } finally {
        setBusy(false);
      }
    },
  };
}
function RoleForm({ role, close }: { role: Role | null; close: () => void }) {
  const [code, setCode] = useState(role?.code ?? '');
  const [name, setName] = useState(role?.name ?? '');
  const [description, setDescription] = useState(role?.description ?? '');
  const [active, setActive] = useState(role?.is_active ?? true);
  const save = useSave(close);
  function submit(e: FormEvent) {
    e.preventDefault();
    void save.submit(() =>
      role
        ? rbacService.updateRole(role, { name, description, is_active: active })
        : rbacService.createRole({ code, name, description }),
    );
  }
  return (
    <Dialog
      open
      title={role ? 'Sửa vai trò' : 'Tạo vai trò'}
      onClose={close}
      dismissDisabled={save.busy}
    >
      <form className="space-y-4" onSubmit={submit}>
        <label className="block text-sm">
          Mã vai trò
          <Input
            required
            minLength={2}
            maxLength={64}
            pattern="[a-z][a-z0-9_\-]+"
            disabled={!!role}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </label>
        <label className="block text-sm">
          Tên vai trò
          <Input required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="block text-sm">
          Mô tả
          <Input
            maxLength={500}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        {role && (
          <label className="flex gap-2 text-sm">
            <input
              type="checkbox"
              checked={active}
              disabled={role.is_system || role.is_default}
              onChange={(e) => setActive(e.target.checked)}
            />
            Hoạt động
          </label>
        )}
        {save.error && (
          <p role="alert" className="text-sm text-red-600">
            {save.error}
          </p>
        )}
        <Button type="submit" disabled={save.busy}>
          {save.busy ? 'Đang lưu...' : 'Lưu vai trò'}
        </Button>
      </form>
    </Dialog>
  );
}
function PermissionMatrix({ role, close }: { role: Role; close: () => void }) {
  const query = useQuery({ queryKey: ['rbac', 'catalog'], queryFn: rbacService.allPermissions });
  const held = useAuthStore((s) => s.user?.permissions ?? []);
  const [selected, setSelected] = useState(role.permission_ids);
  const save = useSave(close);
  const catalog = query.data ?? [];
  const groups = [...new Set(catalog.map((p) => p.module))];
  const blocked = catalog.some((p) => role.permission_ids.includes(p.id) && !held.includes(p.code));
  return (
    <Dialog
      open
      title={'Phân quyền: ' + role.name}
      onClose={close}
      maxWidthClass="max-w-2xl"
      dismissDisabled={save.busy}
    >
      {query.isPending ? (
        <LoadingState />
      ) : query.isError ? (
        <ErrorState message="Không thể tải danh mục quyền" />
      ) : (
        <div className="space-y-4">
          {groups.map((group) => (
            <fieldset key={group} className="rounded-lg border border-slate-200 p-3">
              <legend className="px-1 text-sm font-semibold">{group}</legend>
              {catalog
                .filter((p) => p.module === group)
                .map((p) => (
                  <label key={p.id} className="flex items-start gap-3 py-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selected.includes(p.id)}
                      disabled={
                        blocked ||
                        !held.includes(p.code) ||
                        (role.is_default && p.is_privileged) ||
                        save.busy
                      }
                      onChange={(e) =>
                        setSelected((s) =>
                          e.target.checked ? [...s, p.id] : s.filter((id) => id !== p.id),
                        )
                      }
                    />
                    <span>
                      {p.name}
                      <span className="block font-mono text-xs text-slate-500">{p.code}</span>
                    </span>
                  </label>
                ))}
            </fieldset>
          ))}
          {blocked && (
            <p className="text-sm text-red-600">Bạn không có đủ quyền để sửa vai trò này.</p>
          )}
          {save.error && (
            <p role="alert" className="text-sm text-red-600">
              {save.error}
            </p>
          )}
          <Button
            disabled={save.busy || blocked}
            onClick={() => void save.submit(() => rbacService.assignPermissions(role, selected))}
          >
            Lưu phân quyền
          </Button>
        </div>
      )}
    </Dialog>
  );
}
function DeleteRole({ role, close }: { role: Role; close: () => void }) {
  const save = useSave(close);
  return (
    <Dialog open title="Xóa vai trò" onClose={close} dismissDisabled={save.busy}>
      <p className="mb-4 text-sm">
        Xóa vai trò <strong>{role.name}</strong>? Chỉ có thể xóa vai trò không còn được sử dụng.
      </p>
      {save.error && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {save.error}
        </p>
      )}
      <Button
        variant="danger"
        disabled={save.busy}
        onClick={() => void save.submit(() => rbacService.removeRole(role))}
      >
        Xóa vai trò
      </Button>
    </Dialog>
  );
}
export function RolesView() {
  const filter = usePage();
  const query = useQuery({
    queryKey: ['rbac', 'roles', filter.page, filter.search],
    queryFn: () => rbacService.roles(filter.page, filter.search),
  });
  const write = usePermission(Permission.ROLE_WRITE);
  const remove = usePermission(Permission.ROLE_DELETE);
  const assign = usePermission(Permission.ROLE_ASSIGN_PERMISSIONS, Permission.PERMISSION_READ);
  const [edit, setEdit] = useState<Role | null | undefined>(undefined);
  const [matrix, setMatrix] = useState<Role | null>(null);
  const [deleting, setDeleting] = useState<Role | null>(null);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản lý vai trò"
        description="Quản lý vai trò và tập quyền từ cơ sở dữ liệu"
        actions={write ? <Button onClick={() => setEdit(null)}>Tạo vai trò</Button> : undefined}
      />
      <Listing
        data={query.data}
        loading={query.isPending}
        error={query.isError}
        fetching={query.isFetching}
        filter={filter}
      >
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
            {query.data?.items.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-mono">{r.code}</TableCell>
                <TableCell>
                  {r.name}
                  <span className="block text-xs text-slate-500">
                    {r.is_default ? 'Mặc định' : r.is_system ? 'Hệ thống' : r.description}
                  </span>
                </TableCell>
                <TableCell>{r.is_active ? 'Hoạt động' : 'Vô hiệu hóa'}</TableCell>
                <TableCell>{r.permission_ids.length}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    {write && (
                      <Button size="sm" variant="secondary" onClick={() => setEdit(r)}>
                        Sửa
                      </Button>
                    )}
                    {assign && (
                      <Button size="sm" variant="secondary" onClick={() => setMatrix(r)}>
                        Phân quyền
                      </Button>
                    )}
                    {remove && !r.is_system && !r.is_default && (
                      <Button size="sm" variant="ghost" onClick={() => setDeleting(r)}>
                        Xóa
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Listing>
      {edit !== undefined && <RoleForm role={edit} close={() => setEdit(undefined)} />}
      {matrix && <PermissionMatrix role={matrix} close={() => setMatrix(null)} />}
      {deleting && <DeleteRole role={deleting} close={() => setDeleting(null)} />}
    </div>
  );
}
export function PermissionsView() {
  const filter = usePage();
  const query = useQuery({
    queryKey: ['rbac', 'permissions', filter.page, filter.search],
    queryFn: () => rbacService.permissions(filter.page, filter.search),
  });
  return (
    <div className="space-y-6">
      <PageHeader
        title="Danh mục quyền"
        description="Mã quyền của các chức năng đã được triển khai"
      />
      <Listing<PermissionItem>
        data={query.data}
        loading={query.isPending}
        error={query.isError}
        fetching={query.isFetching}
        filter={filter}
      >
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
            {query.data?.items.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.module}</TableCell>
                <TableCell className="font-mono">{p.code}</TableCell>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.is_privileged ? 'Quản trị' : 'Nghiệp vụ'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Listing>
    </div>
  );
}
function UserRoles({ user, close }: { user: RbacUser; close: () => void }) {
  const query = useQuery({ queryKey: ['rbac', 'all-roles'], queryFn: rbacService.allRoles });
  const [selected, setSelected] = useState(user.role_ids);
  const save = useSave(close);
  return (
    <Dialog open title={'Gán vai trò: ' + user.email} onClose={close} dismissDisabled={save.busy}>
      {query.isPending ? (
        <LoadingState />
      ) : query.isError ? (
        <ErrorState message="Không thể tải vai trò" />
      ) : (
        <div className="space-y-3">
          {query.data.map((r) => (
            <label className="flex gap-2 text-sm" key={r.id}>
              <input
                type="checkbox"
                checked={selected.includes(r.id)}
                disabled={save.busy || (!r.is_active && !user.role_ids.includes(r.id))}
                onChange={(e) =>
                  setSelected((ids) =>
                    e.target.checked ? [...ids, r.id] : ids.filter((id) => id !== r.id),
                  )
                }
              />
              {r.name} ({r.code}){!r.is_active ? ' — Vô hiệu hóa' : ''}
            </label>
          ))}
          {save.error && (
            <p role="alert" className="text-sm text-red-600">
              {save.error}
            </p>
          )}
          <Button
            disabled={save.busy}
            onClick={() => void save.submit(() => rbacService.assignRoles(user, selected))}
          >
            Lưu vai trò
          </Button>
        </div>
      )}
    </Dialog>
  );
}
export function UsersView() {
  const filter = usePage();
  const query = useQuery({
    queryKey: ['rbac', 'users', filter.page, filter.search],
    queryFn: () => rbacService.users(filter.page, filter.search),
  });
  const readRoles = usePermission(Permission.ROLE_READ);
  const assign = usePermission(Permission.USER_ASSIGN_ROLES, Permission.ROLE_READ);
  const roles = useQuery({
    queryKey: ['rbac', 'all-roles'],
    queryFn: rbacService.allRoles,
    enabled: readRoles,
  });
  const [selected, setSelected] = useState<RbacUser | null>(null);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Quản lý tài khoản"
        description="Gán một hoặc nhiều vai trò cho tài khoản hiện có"
      />
      <Listing<RbacUser>
        data={query.data}
        loading={query.isPending}
        error={query.isError}
        fetching={query.isFetching}
        filter={filter}
      >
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
            {query.data?.items.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.is_active ? 'Hoạt động' : 'Vô hiệu hóa'}</TableCell>
                <TableCell>
                  {readRoles && roles.data
                    ? u.role_ids
                        .map((id) => roles.data.find((r) => r.id === id)?.name ?? id)
                        .join(', ') || 'Chưa gán'
                    : u.role_ids.length + ' vai trò'}
                </TableCell>
                <TableCell>
                  {assign && (
                    <Button size="sm" variant="secondary" onClick={() => setSelected(u)}>
                      Gán vai trò
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Listing>
      {selected && <UserRoles user={selected} close={() => setSelected(null)} />}
    </div>
  );
}
