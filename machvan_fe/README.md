# Mạch Văn Frontend

Next.js 16 App Router, React 19, TypeScript, Tailwind v4, Axios, TanStack Query, Zustand, React Hook Form, Zod. Hiện có Auth, Products (feature mẫu) và quản trị RBAC động.

## Chạy local

```sh
npm ci
npm run dev
```

Web app: http://localhost:3000. Tạo .env.local từ .env.example nếu cần đổi base URL, mặc định NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1. Env công khai chỉ đọc trong src/config/api.config.ts; apiClient sử dụng siteConfig. Không sử dụng secret backend ở frontend.

## Kiểm tra

```sh
npm run typecheck
npm test
npm run build
```

## Tài liệu

- [Mục lục kỹ thuật](../machvan_docs/README.md)
- [Frontend architecture](../machvan_docs/architecture/frontend-architecture.md)
- [Feature development guide](../machvan_docs/guides/frontend-feature-guide.md)
- [API contract](../machvan_docs/standards/api-convention.md)
- [Configuration](../machvan_docs/standards/configuration-convention.md)
- [Run local](../machvan_docs/guides/local-development-guide.md)
- [Testing](../machvan_docs/guides/testing-guide.md)

Feature đọc dữ liệu qua service → apiClient; Query hook quản lý cache; UI dùng pagination nested, error helper và component chung. Product hỗ trợ backend cũ/mới trong giai đoạn chuyển đổi. Đọc AGENTS.md và tài liệu Next.js của phiên bản đã cài trước khi viết code liên quan framework.

## Phân quyền

/login và /products vẫn redirect đến route mới. /admin tự chọn trang được cấp quyền; /admin/roles, /admin/permissions, /admin/users dùng permission từ backend. Route/action/menu dùng PermissionGuard/usePermission/Can/useAuthorizedNavigation từ feature Authorization. AuthInitializer quản lý phiên, AuthorizationInitializer độc lập đồng bộ quyền; cả hai được lắp ghép tại app/providers.tsx. Không hardcode quyền theo vai trò. [RBAC](../machvan_docs/standards/authorization-audit.md).

Module/feature quản lý phân quyền tên là `authorization`. RBAC là mô hình quyền động qua PostgreSQL; tên API, migration và CLI hiện hữu không thay đổi.
