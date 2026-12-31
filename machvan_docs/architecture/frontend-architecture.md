# Kiến trúc Frontend

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Axios, TanStack Query, Zustand, React Hook Form và Zod. Feature-based architecture; hiện có Auth, Products và RBAC.

```text
src/
├── app/                       # route, layout, providers
├── components/
│   ├── ui/                    # input, table, button, dialog
│   ├── common/                # pagination, trạng thái, page header
│   └── layout/                # AppShell
├── config/                    # api.config.ts, site.ts, navigation.ts
├── constants/                 # route, permission identifiers
├── features/
│   ├── auth/                  # services, components, schemas, store, utils
│   ├── products/              # components, services, queries, hooks, schemas, types
│   └── authorization/                  # components, services, queries, hooks, schemas, types
├── hooks/                     # hook dùng chung
├── lib/                       # http, api-client, api-error, form-error, query-client, format
└── types/                     # API contract
```

```mermaid
flowchart TD
  Page["App Router page.tsx"] --> View["Feature View / AuthGuard / AppShell"]
  View --> Query["TanStack Query hook"]
  View --> Filter["UI state / form / filter"]
  Query --> Service["Feature service"]
  Service --> Client["Axios apiClient"]
  Config["api.config"] --> Client
  Client --> API["Backend /api/v1"]
  API --> Client --> Service --> Query --> View
```

## Ranh giới

- Page chỉ kết hợp route, layout và feature; component không gọi Axios trực tiếp.
- Service khai báo API endpoint, nhận AbortSignal cho hàm đọc, trả domain data thay vì AxiosResponse. Chuyển đổi contract tại service, không tại UI.
- Query hook quản lý cache server state; query key factory có all/lists/list(filters)/details/detail(id); mutation invalidate đúng namespace.
- React Hook Form + Zod giữ state form, validate phía client; backend vẫn là nguồn kiểm tra cuối.
- Local UI state nằm ở component/custom hook. Zustand hiện giữ phiên xác thực; không dùng làm cache toàn bộ dữ liệu nghiệp vụ.
- Chỉ file trong config được đọc env công khai. `NEXT_PUBLIC_API_URL` được lấy tại `api.config.ts` và dùng trong http/apiClient. Không đưa secret backend vào Next.js client bundle.

## Phiên đăng nhập

`authService.login()` nhận access token và user; refresh token do backend quản lý bằng HttpOnly cookie. API client thêm Bearer token và withCredentials. Khi 401 hợp lệ, refreshHandler gọi refreshSession single-flight, thử lại tối đa một lần; bỏ qua login/refresh và các yêu cầu được đánh dấu skipAuthRefresh. GuestOnly/AuthGuard xử lý trạng thái guest/loading/error/authenticated. Cross-tab sử dụng BroadcastChannel và Web Locks khi trình duyệt hỗ trợ; revision và clear cache bảo vệ kết quả request cũ. Xem [Authentication flow](authentication-flow.md). Không tự lưu refresh token vào localStorage.

## Link nguồn

- [src/features/products/services/product.service.ts](../../machvan_fe/src/features/products/services/product.service.ts)
- [src/types/api.types.ts](../../machvan_fe/src/types/api.types.ts)
- [src/lib/api-client.ts](../../machvan_fe/src/lib/api-client.ts)
- [Feature guide](../guides/frontend-feature-guide.md)

## Phân quyền động

Route /admin chọn trang đầu tiên được cấp quyền; /admin/roles, /admin/permissions, /admin/users quản lý RBAC. useAuthorizedNavigation, PermissionGuard, Can và usePermission thuộc feature authorization, chỉ dùng grants từ auth profile, không có role mapping. AuthorizationInitializer đồng bộ /auth/me khi focus và mỗi 30 giây; 403 FORBIDDEN_PERMISSION kích hoạt sync. AuthInitializer chỉ khởi tạo phiên và xử lý login/logout giữa các tab; app/providers.tsx lắp ghép hai initializer độc lập. Đổi authorization_version hoặc tập role/quyền làm tăng revision và xóa cache.

## Design system và layout

`src/styles/` chứa semantic tokens, typography, motion và layout. `components/ui/` là primitive, `components/common/` là tổ hợp tái sử dụng và state, `components/layout/` là shell/menu/breadcrumb/submenu. `/admin/system` là trang điều hướng thư mục, lọc bằng useAuthorizedNavigation; route CRUD hiện hành không đổi. Trang 404/500 có boundary App Router, 403 nằm trong authorization. Xem [Design system](../standards/design-system.md) và [UI component guide](../guides/ui-component-guide.md).
