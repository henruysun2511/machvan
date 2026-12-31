# Kiến trúc Backend

## 1. Phạm vi hiện tại

NestJS 10 + TypeScript strict + TypeORM + PostgreSQL 17. Monorepo chứa backend và frontend; backend là modular monolith, không giả định đã có microservice hoặc đầy đủ 27 phân hệ. `products` là module CRUD minh họa, không phải nghiệp vụ lưu trữ sản phẩm chính thức.

## 2. Cấu trúc

```text
src/
├── main.ts                      # đọc appConfig, gọi bootstrap, listen
├── bootstrap.ts                 # cấu hình HTTP, middleware, versioning, Swagger
├── app.module.ts                # ghép module và hạ tầng
├── config/                      # duy nhất đọc env qua env.ts
├── common/
│   ├── constants/  decorators/  dto/  entities/  enums/
│   ├── errors/  filters/  guards/  interceptors/  middleware/
│   └── pipes/  response/  swagger/  utils/
├── infrastructure/database/     # options, data-source, migrations
└── modules/
    ├── auth/                    # login, refresh, logout, session
    ├── authorization/            # quyền động, vai trò, quyền và profile
    ├── users/                   # user entity, repository, service nội bộ
    ├── products/                # CRUD mẫu
    └── health/                  # live, ready: controller/service/repository/DTO
```

## 3. Luồng request HTTP

```mermaid
flowchart TD
  Client --> Middleware["Request ID + Cookie + CORS"]
  Middleware --> Guard["JWT / Route Guard"]
  Guard --> Pipe["Validation Pipe"]
  Pipe --> Controller
  Controller --> Service
  Service --> Repository
  Repository --> PostgreSQL
  Service --> Mapper["Response DTO / Mapper"]
  Mapper --> Interceptor["Global Response Interceptor"]
  Interceptor --> JSON
  Guard -. exception .-> Filter["Global Exception Filter"]
  Pipe -. exception .-> Filter
  Service -. exception .-> Filter
  Repository -. database exception .-> Filter
  Filter --> ErrorJSON["Error Response Factory → JSON lỗi"]
```

Global interceptor bao ngoài quá trình xử lý thành công; sơ đồ diễn tả luồng dữ liệu, không phải thứ tự mọi hook NestJS. Với HTTP 204/205/304, stream hoặc response được skip, không bọc JSON. Swagger không thay thế kiểm tra runtime.

## 4. Trách nhiệm

| Tầng | Chỉ làm | Không làm |
|---|---|---|
| Controller | route, decorator, DTO, hiện trạng HTTP | SQL, transaction nghiệp vụ |
| Service | điều phối, quy tắc nghiệp vụ, transaction | phụ thuộc Express response |
| Repository | truy vấn, điều kiện phạm vi, thao tác atomic | bọc API response |
| Entity | ánh xạ dữ liệu, constraint | business workflow |
| Mapper | chọn trường, đổi Entity sang DTO | truy vấn, kiểm tra quyền |
| Common | cơ chế tái sử dụng xuyên module | logic riêng hồ sơ/sản phẩm |
| Config | đọc, parse, validate và cấp config typed | query hoặc workflow nghiệp vụ |
| Infrastructure | vòng đời kết nối, client, data source | nghiệp vụ sử dụng hạ tầng |

## 5. Composition và môi trường

`main.ts` sử dụng `appConfig()`; `createApp()` chạy `validateEnv()` trước NestFactory. TypeORM CLI lẫn Nest dùng chung `databaseOptions()` lấy URL từ `databaseConfig()`. JWT module dùng `jwtOptions()`. Các feature nhận config từ file chuyên biệt, có thể inject provider khi cần mở rộng; không đọc process.env. Xem [Configuration Convention](../standards/configuration-convention.md).

## 6. Mở rộng 27 phân hệ

Mỗi module mới phải có boundary, DTO/mapper và quyền phù hợp yêu cầu SRS/FDD; dùng Products làm mẫu kỹ thuật chứ không sao chép điều kiện owner_id của Products làm quyền tài liệu. Authorization (RBAC động) và audit giao dịch đã có; storage, OCR, Kafka, Elasticsearch, Redis triển khai theo nghiệp vụ. Không khởi tạo các kết nối chưa dùng. Module gọi nhau qua service được export, không truy cập repository riêng của module khác trừ khi đã thiết kế rõ transaction.

## 7. Links nguồn

- [bootstrap.ts](../../machvan_be/src/bootstrap.ts)
- [app.module.ts](../../machvan_be/src/app.module.ts)
- [Products](../../machvan_be/src/modules/products/)
- [API convention](../standards/api-convention.md)

## Shared core

AuthorizationGuard gọi AuthorizationProfileService (export từ AuthorizationModule) để đọc union quyền từ các role active trong DB sau JWT, mặc định từ chối nếu endpoint không khai báo policy. Module `authorization` quản lý roles, permissions, user_roles, role_permissions; audit trong transaction. Xem [Authorization & Audit](../standards/authorization-audit.md).

Health theo cùng ranh giới Products: HealthController gọi HealthService; HealthRepository kiểm tra kết nối DB; HealthDto giữ response công khai. Không đổi /health/live, /health/ready hoặc mã HTTP (503 khi lỗi DB).
