# Quy chuẩn REST API v1

## Endpoint và HTTP status

Base URL: `/api/v1` (URI versioning). Đặt tên danh từ số nhiều, kebab-case; query và business fields snake_case. Không tự nối /api/v1 ở service frontend vì apiClient đã có base URL.

| Method | Ví dụ | Thành công |
|---|---|---|
| GET | /products, /products/:id | 200 |
| POST | /products | 201 |
| PATCH | /products/:id | 200 |
| DELETE | /products/:id?row_version=2 | 204, body rỗng |
| POST | /auth/login, /auth/refresh | 200 |
| POST | /auth/logout | 204, body rỗng |
| GET | /auth/me, /roles, /permissions, /users | 200 |
| POST | /roles | 201 |
| PATCH | /roles/:id | 200 |
| DELETE | /roles/:id | 204, body rỗng |
| PUT | /roles/:id/permissions, /users/:id/roles | 200 |

Chi tiết body và permission từng RBAC endpoint: [Authorization & Audit](authorization-audit.md).

## Success contract

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Lấy dữ liệu thành công",
  "data": {},
  "timestamp": "2026-12-31T08:00:00.000Z",
  "request_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

HTTP status là giá trị chuẩn; statusCode trong envelope phải tương ứng. timestamp là ISO 8601; request_id do server tạo, có ở header X-Request-ID. Controller trả DTO, dùng ResponseMessage; interceptor bọc một lần. Không gọi ApiResponse.success thủ công ở code mới. Với 204/205/304 không có body; StreamableFile, dữ liệu binary và route SkipResponse không bọc JSON. Swagger mô tả chính xác content-type nếu xuất file/SSE.

## Error contract

```json
{
  "success": false,
  "statusCode": 400,
  "code": "VALIDATION_ERROR",
  "message": "Dữ liệu đầu vào không hợp lệ",
  "data": null,
  "field_errors": {"name": ["Tên không được để trống"]},
  "timestamp": "2026-12-31T08:00:00.000Z",
  "request_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

field_errors và details là tùy chọn. Error factory dùng chung trong HTTP và TypeORM filters. Frontend xử lý theo HTTP status và code, không phân tích message. Không trả secret, SQL, stack trace hoặc dữ liệu hồ sơ nhạy cảm. [Danh mục lỗi](error-codes.md).

## Pagination

Query: page mặc định 1 (tối đa 1000000), page_size mặc định 20 (tối đa 100); q, sort_order, sort_by theo DTO và allowlist module. `PaginatedResponse.of(items, total, page, pageSize)` tạo:

```json
{
  "items": [],
  "pagination": {
    "page": 1,
    "page_size": 20,
    "total": 0,
    "total_pages": 0,
    "has_next": false,
    "has_previous": false
  }
}
```

Object này nằm trong success.data. total_pages = ceil(total/page_size), rỗng = 0. Product v1 còn trường phẳng deprecated, tính từ chính pagination. API mới chỉ trả cấu trúc nested. Frontend danh sách Product dùng normalizePagination, component đọc result.pagination.*

## Validation và Swagger

ValidationPipe whitelist + forbidNonWhitelisted, transform có chủ đích, implicit conversion tắt. DTO khai báo class-validator và ApiProperty; dùng @Type/@Transform tường minh. PATCH phân biệt undefined (không thay), null (xóa nếu được phép), false và 0. UUID dùng ParseUUIDPipe; các giá trị sort phải allowlist. SwaggerDoc nhận responseType, bodyType, status, bearerAuth, isArray, errors. Bổ sung đúng 400/401/403/404/409/422/429 theo contract module. HTTP 204 không khai báo schema body.

Swagger development/staging: /api/docs, /api/docs-json (legacy /docs, /docs-json). Production tắt Swagger qua appConfig. Health /api/v1/health/live và /api/v1/health/ready public, chỉ trả trạng thái.

## Authentication

Authorization: Bearer access_token. Refresh cookie machvan_refresh, HttpOnly, path /api/v1/auth; login/refresh/logout có @Public nhưng vẫn kiểm tra Origin và rate limit. Logout bằng refresh cookie hoặc bearer hợp lệ, idempotent 204. Không trả refresh token trong JSON. Xem [Security](security-convention.md).

## Tương thích

[API Migration Guide](../guides/api-migration-guide.md). Mọi thay đổi contract đồng bộ frontend, Swagger, test và docs. Không xóa alias cũ khi còn client chưa chuyển.
