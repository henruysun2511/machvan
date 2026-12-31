# Mạch Văn Backend

Backend NestJS, TypeScript strict, TypeORM và PostgreSQL 17. Module `products` là mẫu CRUD cho dữ liệu thuộc từng tài khoản. Quyền sở hữu đến từ `sub` của JWT đã xác thực. Auth, phiên đăng nhập và RBAC động qua PostgreSQL đã được tích hợp. Không có mapping role-permission runtime.

## Kế hoạch và lựa chọn thiết kế

| Bước | Cách triển khai | Tiêu chí hoàn tất |
| --- | --- | --- |
| 1. Thiết lập backend | Tham khảo `NGOCLINH/ngoclinh_be`. Giữ cấu trúc feature module, DTO, mapper và repository. Dùng migration tường minh và cùng một cấu hình database cho ứng dụng lẫn CLI. | Typecheck, build và khởi động được bản build. Migration chạy và hoàn tác được trên PostgreSQL. |
| 2. Viết module mẫu | Mỗi tài khoản có danh mục sản phẩm riêng. Controller nhận request, service kiểm tra nghiệp vụ, repository quản lý truy vấn và mapper chọn trường phản hồi. | Có đủ tạo, danh sách, chi tiết, cập nhật và xóa mềm. SKU duy nhất theo tài khoản. Ghi theo phiên bản. |
| 3. Kiểm chứng | Unit test cho DTO/service. Test HTTP khởi tạo AppModule thật với PostgreSQL trong schema riêng. | Từ chối ghi sai chủ, giữ được 0/false/null khi PATCH, trả 409 khi hai request cạnh tranh, tái sử dụng được SKU sau xóa mềm. |

## Chạy local

Cần Node.js 22 trở lên và PostgreSQL 17. Từ thư mục `machvan_be`, chạy `npm ci`. Khi thiết lập một bản sao mới, chạy `npm run setup:local` để tạo `.env` với mật khẩu database và khóa JWT ngẫu nhiên. Script sử dụng chế độ tạo mới; nếu file đã tồn tại sẽ báo lỗi thay vì ghi đè.

**Dùng Docker Compose** để tạo database phát triển:

```sh
docker compose up -d --wait
npm run migration:run
npm run dev
```

Nếu Compose được cài dưới dạng lệnh độc lập, dùng `docker-compose up -d --wait`. Với PostgreSQL đã có sẵn, trỏ `DATABASE_URL` trong `.env` tới database riêng của dự án rồi chạy hai lệnh npm phía trên. API mặc định nghe cổng 3001. Swagger UI ở `http://localhost:3001/api/docs` và OpenAPI JSON ở `/api/docs-json`; các đường dẫn `/docs` và `/docs-json` vẫn tương thích.

Để thử API, sinh token local có thời hạn một giờ bằng lệnh dưới đây. Dùng cùng UUID cho các lần thử của cùng tài khoản. Dán token vào **Authorize** trên Swagger UI.

```sh
npm run --silent dev:token -- <user-uuid>
```

## Hợp đồng Product

Các phản hồi 200 và 201 có dạng `{ success, statusCode, message, data, timestamp, request_id }`. Client đã dùng phiên bản trả DTO trực tiếp cần đổi `body.id` thành `body.data.id`, và `body.items` thành `body.data.items` cho danh sách. Khi DELETE thành công, HTTP 204 có body rỗng.

Khi request thất bại, client đọc `body.code` và `body.message`; response lỗi có `success: false`, `statusCode`, `data: null`, timestamp và request_id. Metadata phân trang nằm trong `data.pagination`; Product vẫn trả aliases cũ trong giai đoạn chuyển đổi. Xem [API convention](../machvan_docs/standards/api-convention.md). Lỗi validation có thêm `body.field_errors` theo tên trường. Controller dùng `@CurrentUser('id')` để lấy chủ sở hữu từ JWT và `@SwaggerDoc` để khai báo DTO bên trong `data`.

| Method | Đường dẫn | Kết quả |
| --- | --- | --- |
| POST | `/api/v1/products` | 201, sản phẩm mới với `row_version = 1` |
| GET | `/api/v1/products` | 200, danh sách phân trang của tài khoản |
| GET | `/api/v1/products/{id}` | 200, chi tiết sản phẩm |
| PATCH | `/api/v1/products/{id}` | 200, dữ liệu mới cùng phiên bản tiếp theo |
| DELETE | `/api/v1/products/{id}?row_version=2` | 204, xóa mềm đúng phiên bản |

Ví dụ body tạo sản phẩm:

```json
{ "sku": "SO-001", "name": "Sổ tay", "price_vnd": "15000", "stock": 12 }
```

Giá VND là chuỗi số nguyên không âm, tối đa 15 chữ số. SKU chuẩn hóa thành chữ hoa. Hai chủ sở hữu có thể dùng cùng SKU. Danh sách hỗ trợ `q`, trạng thái, danh mục, tồn kho, khoảng giá, khoảng thời gian tạo và các trường sắp xếp trong Swagger. `page_size` tối đa 100.

Ví dụ PATCH giữ nguyên giá và tên, đặt tồn kho bằng 0 và xóa mô tả:

```json
{ "row_version": 1, "stock": 0, "description": null }
```

Request thiếu token hoặc token không hợp lệ nhận 401. Sản phẩm của tài khoản khác và sản phẩm đã xóa cùng trả 404. Nếu phiên bản cũ, API trả 409 với `PRODUCT_VERSION_CONFLICT` để client tải lại. SKU đang được dùng trả 409 với `PRODUCT_SKU_ALREADY_EXISTS`.

## Cấu hình tập trung

Mọi biến môi trường được đọc tại src/config/env.ts; app.config, auth.config, jwt.config, database.config và test.config cung cấp cấu hình chuyên biệt. Bootstrap chạy validation.schema.ts trước tạo app. Không đọc process.env trong feature, main, bootstrap, repository hoặc script. Xem [Configuration Convention](../machvan_docs/standards/configuration-convention.md). Backend và migration CLI cùng sử dụng databaseConfig qua databaseOptions.

## Tổ chức hạ tầng

`src/infrastructure/database/` chứa cấu hình kết nối PostgreSQL, data source cho CLI và migration. Repository có truy vấn riêng của sản phẩm nằm ở `src/modules/products/repositories/`. Ví dụ, khi chỉnh bộ lọc danh sách sản phẩm, sửa `ProductRepository`. Khi chỉnh cấu hình kết nối dùng chung, sửa `infrastructure/database/options.ts`.

Khi tích hợp thêm dịch vụ:

| Nhu cầu | Vị trí đề xuất | Ví dụ sử dụng |
| --- | --- | --- |
| Cache bằng Redis | `src/infrastructure/cache/` | `CacheModule` quản lý kết nối Redis và export `CacheService`. Module sử dụng quyết định cache dữ liệu nào, TTL bao lâu và khi nào xóa cache. |
| Lưu tệp trên MinIO | `src/infrastructure/storage/` | `StorageModule` cấu hình MinIO và export `StorageService` để lưu đối tượng hoặc tạo URL ký sẵn. Module sử dụng kiểm tra quyền và quyết định tệp thuộc bản ghi nào. |

Mỗi module hạ tầng tự quản lý vòng đời client. Feature khai báo dependency qua `imports` của Nest và inject service mà nó cần.

## Đọc module để viết feature tiếp theo

Theo luồng PATCH trong [controller](src/modules/products/controllers/products.controller.ts), [service](src/modules/products/services/products.service.ts), [repository](src/modules/products/repositories/product.repository.ts) và [mapper](src/modules/products/mapper/product.mapper.ts). DTO xác định trường nào được gửi và cách hiểu giá trị bị bỏ qua. Service chỉ định trường được cập nhật. Repository gắn chủ sở hữu, phiên bản và trạng thái xóa vào chính lệnh ghi. Unique index trong [migration](src/infrastructure/database/migrations/1798000000000-create-products.ts) bảo vệ SKU ngay cả khi hai request cùng vượt qua kiểm tra của service.

Khi thêm module, khai báo entity và provider trong feature module, import feature vào `AppModule`, đăng ký entity và migration ở `src/infrastructure/database/options.ts`. Chạy test qua API để kiểm tra cả validation, dependency injection và truy vấn thật.

## Kiểm tra và chạy bản build

```sh
npm run typecheck
npm test
npm run test:e2e
npm run build
npm run migration:run:prod
npm start
```

`npm test` chạy unit test độc lập với database. `test:e2e` cần `TEST_DATABASE_URL` trỏ tới database phát triển hoặc test có quyền tạo schema. Mỗi lần chạy, suite tạo schema ngẫu nhiên, chạy migration theo thứ tự lên/xuống/lên, gửi request HTTP rồi dọn schema. `migration:run:prod` áp dụng migration đã biên dịch cho `DATABASE_URL` trước khi khởi động bản build. Trên môi trường triển khai, cấu hình khóa JWT, issuer, audience và thông tin PostgreSQL riêng.

## Tài liệu kỹ thuật hiện hành

- [Mục lục docs](../machvan_docs/README.md)
- [Backend architecture](../machvan_docs/architecture/backend-architecture.md)
- [Module development guide](../machvan_docs/guides/backend-module-guide.md)
- [Database convention](../machvan_docs/standards/database-convention.md)
- [Security convention](../machvan_docs/standards/security-convention.md)
- [Testing guide](../machvan_docs/guides/testing-guide.md)

## RBAC động

Chạy migration mới trước khi khởi động. Tạo tài khoản admin bằng `npm run user:create -- <email> <uuid> admin` (mã role được tra DB); tài khoản hiện hữu giữ vai trò cũ. API /auth/me, /roles, /permissions, /users dùng response chuẩn; xem [RBAC](../machvan_docs/standards/authorization-audit.md) và [migration/rollback](../machvan_docs/guides/rbac-migration-guide.md).

Module/feature quản lý phân quyền tên là `authorization`. RBAC là mô hình quyền động qua PostgreSQL; tên API, migration và CLI hiện hữu không thay đổi.

Health theo cấu trúc controller/service/repository/DTO; readiness truy vấn DB ở repository, giữ nguyên API và status 503.
