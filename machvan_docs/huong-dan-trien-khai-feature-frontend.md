# Mạch Văn Frontend (`machvan_fe`) — Hướng dẫn triển khai lập trình Feature

Tài liệu hướng dẫn kiến trúc, quy ước đặt tên, quy trình Git và các bước xây dựng một feature hoàn chỉnh trong `machvan_fe` (Next.js App Router + TypeScript + TanStack Query + React Hook Form + Zod + Tailwind CSS).

> Cập nhật sau refactor: [quy chuẩn hiện hành](../docs/README.md), [Frontend Feature Guide](../docs/guides/frontend-feature-guide.md) và [API Convention](../docs/standards/api-convention.md) là nguồn chuẩn khi có khác biệt. API base URL phải lấy từ config, không đọc env trong feature.

---

## Phần 1. Kiến trúc tổng thể và ranh giới các tầng

`machvan_fe` tổ chức theo **Feature-based Architecture** (`src/features/<feature>/`) kết hợp các tầng dùng chung (`src/components/`, `src/lib/`, `src/hooks/`, `src/types/`).

```text
App Router (src/app/<route>/page.tsx)
  └── AuthGuard + AppShell
        └── Feature View (src/features/<feature>/components/*-view.tsx)
              ├── Feature Filter Hook (hooks/use-*-filter.ts)
              ├── Feature UI Components (*-filters.tsx, *-table.tsx, *-dialog.tsx)
              └── TanStack Query Hooks (queries/use-*-query.ts)
                    └── Feature Service (services/*.service.ts)
                          └── apiClient (src/lib/api-client.ts)
                                └── Backend API (/api/v1/...)
```

### Vai trò và ranh giới từng tầng

| Tầng | Trách nhiệm | Được gọi tới | Không được làm |
|---|---|---|---|
| **App Router (`src/app/`)** | Khai báo route, bọc `<AuthGuard>` / `<GuestOnly>` và `<AppShell>` | Feature View, Layout | Chứa logic fetch API, state form hay bảng |
| **Components (`components/`)** | Hiển thị UI, xử lý tương tác form/dialog, nhận props hoặc gọi Query/Filter hook | `ui/`, `common/`, `queries/`, `hooks/`, `lib/format` | Gọi `apiClient` trực tiếp; viết lặp lại helper (`formatVnd`, debounce...) |
| **Queries (`queries/`)** | Quản lý cache server state bằng TanStack Query, Key Factory, invalidation, toast lỗi | `services/`, `lib/api-error` | Chứa JSX; tự giữ state filter cục bộ |
| **Services (`services/`)** | Gọi HTTP qua `apiClient`, gõ generic `ApiSuccessPayload<T>`, truyền `AbortSignal` | `apiClient`, `types/` | Hiển thị `toast`, truy cập router hoặc React hooks |
| **Schemas & Types** | Mô tả hợp đồng dữ liệu (`snake_case` khớp `machvan_be`) và validate form bằng Zod | `types/api.types.ts` | Gọi API hoặc chứa side-effect |

### Thành phần dùng chung có sẵn

| Đường dẫn | Vai trò |
|---|---|
| `src/components/ui/` | UI primitives thuần túy: `Button`, `Input`, `Select`, `Textarea`, `Dialog`, `FormField`, `Table` |
| `src/components/common/` | Composite components dùng chung: `PageHeader`, `Pagination`, `ConfirmDialog`, `LoadingState`, `EmptyState`, `ErrorState` |
| `src/components/layout/` | Khung giao diện: `AppShell` (topbar/navigation + user + logout) |
| `src/config/site.ts` | Cấu hình chung (`siteConfig.name`, `title`, `apiBaseUrl`) |
| `src/constants/routes.ts` | Hằng số route (`ROUTES.HOME`, `ROUTES.LOGIN`, `ROUTES.PRODUCTS`) |
| `src/hooks/use-debounce.ts` | Hook `useDebounce` cho ô tìm kiếm |
| `src/lib/api-client.ts` | Axios instance (`withCredentials: true`), tự gắn Bearer token & single-flight refresh khi `401` |
| `src/lib/api-error.ts` | `extractErrorMessage()`, `getApiErrorCode()`, `getApiErrorPayload()` |
| `src/lib/format.ts` | `formatVnd()`, `formatDateTime()` |
| `src/types/api.types.ts` | `ApiResponse<T>`, `ApiSuccessPayload<T>`, `PaginatedResponse<T>`, `PaginationParams`, `SortOrder` |

---

## Phần 2. Quy ước đặt tên và cấu trúc thư mục

### 2.1 Cấu trúc thư mục `src/`

```text
src/
├── app/                   # Next.js App Router pages & layouts
├── components/
│   ├── ui/                # Primitives: button, input, dialog, form-field, table
│   ├── common/            # Composite: page-header, pagination, confirm-dialog, states
│   └── layout/            # app-shell
├── config/                # site.ts
├── constants/             # routes.ts
├── features/              # Các nghiệp vụ chính (auth, products, ...)
├── hooks/                 # Custom hooks dùng chung (use-debounce.ts)
├── lib/                   # api-client, api-error, query-client, format, cn
└── types/                 # api.types.ts
```

### 2.2 Quy ước đặt tên file và thư mục
- **100% `kebab-case`** cho cả thư mục, component, hook, service, schema, type (khớp chuẩn `machvan_be` và `ngoclinh_fe`).
- Tên thư mục feature dùng **danh từ số nhiều**: `src/features/products/`, `src/features/orders/`.

| Vai trò | Cú pháp tên file | Ví dụ (`products`) |
|---|---|---|
| Types | `<entity>.types.ts` | `product.types.ts` |
| Zod Schema | `<entity>.schema.ts` | `product.schema.ts` |
| Service | `<entity>.service.ts` | `product.service.ts` |
| Query Hooks | `use-<feature>-query.ts` | `use-products-query.ts` |
| Filter / State Hook | `use-<feature>-filter.ts` | `use-products-filter.ts` |
| View chính | `<feature>-view.tsx` | `products-view.tsx` |
| Components con | `<entity>-<vai-tro>.tsx` | `product-filters.tsx`, `product-table.tsx`, `product-form-dialog.tsx`, `product-detail-dialog.tsx`, `product-delete-dialog.tsx`, `product-status-badge.tsx` |
| Barrel export | `index.ts` | `src/features/products/index.ts` |
| Unit Test | `test/unit/<entity>.*.test.ts` | `test/unit/product.schema.test.ts`, `test/unit/product.service.test.ts` |

---

## Phần 3. Quy trình Git

1. Đồng bộ `main`: `git checkout main && git pull origin main`
2. Tạo nhánh: `git checkout -b feature/<ten-feature>` (hoặc `fix/...`, `refactor/...`, `test/...`)
3. Commit theo chuẩn Conventional Commits:
   - `feat(products): add product filters and table components`
   - `fix(auth): handle 500 error state on session refresh`
   - `test(products): add unit tests for product schema and service`
4. Trước khi push, bắt buộc chạy:
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```
5. Rebase `origin/main` trước khi tạo Pull Request.

---

## Phần 4. Hướng dẫn xây dựng một Feature qua 8 bước

Ví dụ minh họa lấy từ feature **`products`** (`src/features/products/`).

```text
src/features/products/
├── index.ts
├── types/product.types.ts
├── schemas/product.schema.ts
├── services/product.service.ts
├── queries/use-products-query.ts
├── hooks/use-products-filter.ts
└── components/
    ├── products-view.tsx
    ├── product-filters.tsx
    ├── product-table.tsx
    ├── product-status-badge.tsx
    ├── product-form-dialog.tsx
    ├── product-detail-dialog.tsx
    └── product-delete-dialog.tsx
```

### Bước 1. Khai báo Types (`types/product.types.ts`)
- Giữ nguyên tên trường `snake_case` khớp với DTO của `machvan_be` (`price_vnd`, `row_version`, `page_size`, `created_at`).
- Dùng lại `PaginatedResponse<T>`, `PaginationParams`, `SortOrder` từ `@/types/api.types`.

```ts
import type { PaginatedResponse, PaginationParams, SortOrder } from '@/types/api.types';

export type ProductStatus = 'draft' | 'active' | 'archived';
export type ProductSortBy = 'created_at' | 'updated_at' | 'name' | 'sku' | 'price_vnd' | 'stock';

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  category: string | null;
  price_vnd: string;
  stock: number;
  status: ProductStatus;
  is_featured: boolean;
  row_version: number;
  created_at: string;
  updated_at: string;
}

export type ProductListResponse = PaginatedResponse<Product>;

export interface ProductQueryParams extends PaginationParams {
  q?: string;
  status?: ProductStatus;
  category?: string;
  is_featured?: boolean;
  in_stock?: boolean;
  price_min?: string;
  price_max?: string;
  sort_by?: ProductSortBy;
  sort_order?: SortOrder;
}
```

### Bước 2. Xây dựng Zod Schema (`schemas/product.schema.ts`)
- Validate đồng bộ với DTO backend (regex, độ dài, chuẩn hóa `trim()`, `toUpperCase()`), dùng `z.infer` để sinh type cho React Hook Form.

### Bước 3. Xây dựng Service (`services/product.service.ts`)
- **Bắt buộc khai báo hằng số prefix ở đầu file** (ví dụ `const PRODUCTS_BASE_URL = '/products';`).
- Gõ kiểu HTTP success bằng `ApiSuccessPayload<T>`.
- Các hàm đọc (`list`, `getById`) phải nhận `signal?: AbortSignal` để TanStack Query tự hủy request cũ khi đổi filter/unmount.

```ts
import { apiClient } from '@/lib/api-client';
import { normalizePagination, type ApiSuccessPayload, type LegacyPaginatedResponse } from '@/types/api.types';
import type { Product, ProductQueryParams, ProductListResponse } from '../types/product.types';

const PRODUCTS_BASE_URL = '/products';

export const productService = {
  async list(params: ProductQueryParams, signal?: AbortSignal): Promise<ProductListResponse> {
    const res = await apiClient.get<ApiSuccessPayload<ProductListResponse | LegacyPaginatedResponse<Product>>>(PRODUCTS_BASE_URL, {
      params,
      signal,
    });
    return normalizePagination(res.data.data);
  },

  async remove(id: string, rowVersion: number): Promise<void> {
    await apiClient.delete(`${PRODUCTS_BASE_URL}/${id}`, {
      params: { row_version: rowVersion },
    });
  },
};
```

Danh sách trả về data.items và data.pagination; UI đọc metadata từ data.pagination. Module mới dùng nested pagination, Product sử dụng normalizePagination để hỗ trợ legacy.

### Bước 4. Xây dựng TanStack Query Hooks (`queries/use-products-query.ts`)
- Luôn tạo **Query Key Factory** (`productsKeys`) phân cấp `all -> lists -> list(filters)` và `details -> detail(id)`.
- Dùng `keepPreviousData` cho danh sách phân trang để tránh giật UI khi chuyển trang.
- Khi update thành công, cập nhật cache chi tiết bằng `queryClient.setQueryData(...)` và invalidate `lists()`.
- Dùng `toast` (`sonner`) + `extractErrorMessage(err)` trong `onError`. Nếu gặp lỗi xung đột phiên bản (`409 PRODUCT_VERSION_CONFLICT`), invalidate lại `detail` và `lists`.

### Bước 5. Xây dựng Custom Hook quản lý Filter (`hooks/use-products-filter.ts`)
- Dùng `useDebounce` từ `@/hooks/use-debounce` cho ô tìm kiếm.
- Khi thay đổi bất kỳ điều kiện lọc nào (`status`, `sortBy`, `searchInput`), tự reset `page` về `1`.

### Bước 6. Xây dựng Components (`components/`)
- Tách rõ trách nhiệm:
  - `*-filters.tsx`: thanh lọc tìm kiếm, select.
  - `*-table.tsx`: bảng hiển thị dữ liệu, gọi callback `onView`, `onEdit`, `onDelete`.
  - `*-form-dialog.tsx`: form tạo/sửa dùng `FormField` + React Hook Form + `zodResolver`, khai báo `EMPTY_FORM_VALUES` dùng chung (không lặp object mặc định), truyền `row_version` khi cập nhật.
  - `*-detail-dialog.tsx`: xem chi tiết dùng `useProductDetailQuery(id)` và `@/lib/format`.
  - `*-delete-dialog.tsx`: dùng `<ConfirmDialog>` từ `@/components/common`.
  - `*-view.tsx`: container gắn kết filter, query, table, `<Pagination>`, `<LoadingState>`, `<EmptyState>`, `<ErrorState>` và các dialog. **Không** đặt logic `logout` hay layout tổng vào View của feature (đã có `AppShell` đảm nhiệm).

### Bước 7. Export qua `index.ts` và gắn vào App Router
- Tạo `src/features/<feature>/index.ts` export toàn bộ public types, schemas, services, queries, hooks, components.
- Tạo page tại `src/app/<route>/page.tsx` bọc `<AuthGuard>` và `<AppShell>`:
  ```tsx
  import { AppShell } from '@/components/layout';
  import { AuthGuard } from '@/features/auth';
  import { ProductsView } from '@/features/products';

  export default function ProductsPage() {
    return (
      <AuthGuard>
        <AppShell>
          <ProductsView />
        </AppShell>
      </AuthGuard>
    );
  }
  ```
- Thêm đường dẫn mới vào `ROUTES` trong `src/constants/routes.ts` (không hardcode string route ở component).

### Bước 8. Viết Unit Test và kiểm tra
- Tạo test trong `test/unit/`:
  - `<entity>.schema.test.ts`: kiểm tra chuẩn hóa và reject dữ liệu sai.
  - `<entity>.service.test.ts`: spy `apiClient`, kiểm tra endpoint, params và `AbortSignal`.
- Chạy đầy đủ bộ kiểm tra:
  ```bash
  npm run typecheck
  npm test
  npm run build
  ```

---

## Phần 5. Checklist trước khi tạo Pull Request

| STT | Hạng mục kiểm tra |
|---|---|
| 1 | Nhánh tạo từ `main` mới nhất, tên nhánh và commit đúng quy ước. |
| 2 | Thư mục và toàn bộ file trong feature đặt tên theo `kebab-case`. |
| 3 | Service khai báo hằng số `*_BASE_URL` ở đầu file, gõ `ApiSuccessPayload<T>` và truyền `AbortSignal` cho hàm đọc. |
| 4 | Query có Key Factory, `keepPreviousData` cho phân trang và xử lý lỗi bằng `extractErrorMessage` / `getApiErrorCode`. |
| 5 | Dùng `src/components/ui/`, `src/components/common/`, `src/hooks/use-debounce.ts`, `src/lib/format.ts`, `ROUTES`; không viết lặp trong feature. |
| 6 | View được tách gọn (`*-filters`, `*-table`, `*-dialog`), không chứa logic `auth`/`logout`. |
| 7 | Đã export qua `index.ts` và gắn vào `src/app/` với `<AuthGuard>` + `<AppShell>`. |
| 8 | Đã viết unit test cho schema và service; `npm run typecheck`, `npm test`, `npm run build` đều pass. |
