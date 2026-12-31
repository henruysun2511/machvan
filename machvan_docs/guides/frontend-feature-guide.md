# Hướng dẫn triển khai feature Frontend

Tham chiếu [features/products](../../machvan_fe/src/features/products/) và [features/auth](../../machvan_fe/src/features/auth/). [features/authorization](../../machvan_fe/src/features/authorization/) dùng cùng cấu trúc Products; mỗi view/table/dialog, service, schema và query hook có trách nhiệm riêng. Kiểm tra OpenAPI, DTO, rule và mã lỗi backend trước phát triển giao diện.

## 1. Cấu trúc feature

```text
features/<feature>/
├── components/                     # view, filter, table, dialogs
├── hooks/use-<feature>-filter.ts
├── queries/use-<feature>-query.ts
├── schemas/<feature>.schema.ts
├── services/<feature>.service.ts
├── types/<feature>.types.ts
└── index.ts                         # public exports
app/<route>/page.tsx
```

## 2. Trình tự

1. Định nghĩa type theo DTO backend, query kế thừa PaginationParams nếu cần, giữ business field snake_case. Dùng PaginatedResponse<T> và PaginationMeta dùng chung.
2. Định nghĩa Zod schema cho form; không tự đổi null/undefined/0/false. Backend là validation cuối.
3. Service dùng apiClient, hằng *_BASE_URL, generic ApiSuccessPayload<T> (wire-compatible), trả response.data.data. Axios reject lỗi HTTP; xử lý qua api-error. Các hàm đọc nhận AbortSignal.
4. Query hook dùng query key factory rõ ràng; mutation update cache chi tiết/invalidate list. Không hiển thị toast trong service.
5. Filter hook dùng debounce, reset page=1 khi đổi lọc/sort.
6. View ghép PageHeader, filters, table, Pagination, loading/error/empty states, confirm/dialog. Kiểm tra 204 không có body.
7. Page dùng AuthGuard và AppShell theo route hiện tại. Bổ sung test type/service/schema/query và kiểm tra UI với BE thật.

## 3. API list mẫu đang dùng

```ts
import { apiClient } from '@/lib/api-client';
import {
  normalizePagination,
  type ApiSuccessPayload,
  type LegacyPaginatedResponse,
} from '@/types/api.types';

const PRODUCTS_BASE_URL = '/products';

async function listProducts(params: ProductQueryParams, signal?: AbortSignal) {
  const res = await apiClient.get<
    ApiSuccessPayload<ProductListResponse | LegacyPaginatedResponse<Product>>
  >(PRODUCTS_BASE_URL, { params, signal });
  return normalizePagination(res.data.data);
}
```

Imports Product, ProductQueryParams và ProductListResponse lấy từ types của feature. normalizePagination chỉ cần cho API được chuyển đổi từ legacy; module mới khai báo nested pagination đúng contract. Component đọc data.items và data.pagination.page, total, total_pages, has_next, has_previous. Không để UI rải logic fallback.

## 4. Xử lý lỗi

getApiErrorCode và extractErrorMessage phục vụ thông báo. Với lỗi 400, form mới nên map field_errors lên setError tương ứng. Product hiện xử lý lỗi theo helper và một số mã nghiệp vụ; không giả định mọi field backend đã được map tự động. 409 PRODUCT_VERSION_CONFLICT phải tải lại bản ghi và danh sách, không retry tự động. 401 do apiClient xử lý; 403 và 5xx không tự refresh.

## 5. Config và auth

Không gọi process.env trong feature. apiClient dùng siteConfig.apiBaseUrl → apiConfig.baseUrl → NEXT_PUBLIC_API_URL. Không hardcode URL backend; không thêm secret vào client bundle. Giữ Axios withCredentials, Zustand và refresh single-flight hiện có. Không dùng service khác cho một số endpoint auth vì sẽ mất cơ chế chuẩn.

## 6. Checklist

- [ ] API contract và type khớp BE; query params được truyền đúng.
- [ ] Form, validation, trạng thái loading/empty/error/permission phù hợp.
- [ ] Pagination nested, filter reset trang, AbortSignal cho danh sách.
- [ ] Cache invalidation đúng, xung đột dữ liệu có hướng xử lý.
- [ ] Không đọc env hoặc token trực tiếp ngoài cơ chế config/auth.
- [ ] Vitest, typecheck, Next build pass; kiểm tra UI thủ công nếu có sửa giao diện.

Import PermissionGuard ở page, usePermission hoặc Can ở action từ public entry `@/features/authorization`; Can có file riêng. Khai báo permission cho navigation và dùng useAuthorizedNavigation ở menu/redirect. AuthorizationInitializer quản lý đồng bộ quyền, app/providers lắp ghép với AuthInitializer. Không dùng role code để bật menu/nút. Backend vẫn quyết định quyền và scope; lỗi 403 không retry mutation. [RBAC](../standards/authorization-audit.md).

## Giao diện thống nhất

Tạo feature theo Products; import component từ `@/components/ui`, `@/components/common`, dùng token semantic thay vì mã màu. Mỗi component độc lập một file; compound Table giữ API chung. Tách primitive khỏi nghiệp vụ, không import UI prototype JavaScript. Đăng ký route thật trong config/navigation với permission identifier do BE định nghĩa; menu, submenu và tìm chức năng tự lọc quyền. Xem [UI component guide](ui-component-guide.md) và [Design system](../standards/design-system.md).
