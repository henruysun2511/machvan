# Danh mục mã lỗi

Mã lỗi phải ổn định, tên UPPER_SNAKE_CASE; message tiếng Việt có thể điều chỉnh. Không dùng message làm điều kiện xử lý phía frontend. Mã nghiệp vụ khai báo trong constants của module và ném AppError/exception kế thừa.

## Hệ thống chung

| HTTP | Code | Ý nghĩa |
|---|---|---|
| 400 | VALIDATION_ERROR | ValidationPipe; field_errors theo trường |
| 400 | BAD_REQUEST | BadRequestException thông thường |
| 401 | UNAUTHORIZED | Token thiếu/sai/hết hạn, session không còn hoạt động |
| 403 | FORBIDDEN | ForbiddenException thông thường |
| 404 | NOT_FOUND | NotFoundException hoặc route không tồn tại |
| 409 | CONFLICT | ConflictException thông thường |
| 429 | TOO_MANY_REQUESTS | HTTP 429 chung |
| 500 | INTERNAL_ERROR | Lỗi không dự kiến, body đã làm sạch |
| 503 | SERVICE_UNAVAILABLE | Dịch vụ không sẵn sàng |
| Theo exception | HTTP_EXCEPTION | Fallback khi không xác định được mã |

HTTP exception không có code riêng dùng tên lỗi chuẩn hóa hoặc tên HttpStatus; danh sách trên là các trường hợp thông dụng, không phải tất cả status. AppError có code được giữ cho lỗi dưới 500. Lỗi HTTP >=500 được làm sạch; TypeORM filter có mã database riêng.

## Auth

| HTTP | Code | Client |
|---|---|---|
| 401 | INVALID_CREDENTIALS | Thông báo sai email/mật khẩu; không refresh login |
| 401 | INVALID_SESSION | Phiên không hợp lệ/hết hạn; chuyển trạng thái phiên |
| 403 | INVALID_ORIGIN | Request không được phép từ origin; không retry 401 |
| 429 | AUTH_RATE_LIMITED | Báo giới hạn yêu cầu, không lặp liên tục |

## Product

| HTTP | Code | Client |
|---|---|---|
| 404 | PRODUCT_NOT_FOUND | Không tìm thấy hoặc ngoài phạm vi owner |
| 409 | PRODUCT_SKU_ALREADY_EXISTS | Hiển thị field_errors.sku |
| 409 | PRODUCT_VERSION_CONFLICT | Tải lại bản ghi và danh sách, không ghi đè tự động |
| 400 | PRODUCT_EMPTY_UPDATE | Yêu cầu bổ sung thông tin cần sửa |
| 400 | PRODUCT_INVALID_FILTER | Hiển thị lỗi tại trường lọc |

## PostgreSQL / TypeORM

| SQLSTATE | HTTP | Code |
|---|---|---|
| 23505 | 409 | DUPLICATE_RESOURCE |
| 23503 | 422 | INVALID_REFERENCE |
| 23514 | 422 | BUSINESS_CONSTRAINT_VIOLATION |
| 22P02 | 400 | INVALID_INPUT_FORMAT |
| 40001 / 40P01 | 409 | CONCURRENT_MODIFICATION |
| Khác | 500 | DATABASE_ERROR |

Repository Product chuyển riêng unique index SKU thành PRODUCT_SKU_ALREADY_EXISTS, tránh lỗi khác nhau khi thao tác đồng thời. Không trả chi tiết driverError, câu query, tham số hoặc stack trace.

## Thêm mã mới

1. Kiểm tra mã chung hoặc mã module đã tồn tại.
2. Khai báo tên rõ nghĩa, đúng nơi; chọn HTTP status đúng bản chất.
3. Thêm exception typed, message an toàn và field_errors nếu phù hợp.
4. Bổ sung test backend và hành vi UI, cập nhật bảng này và Swagger.

## RBAC

| HTTP | Code | Ý nghĩa |
|---|---|---|
| 403 | FORBIDDEN_PERMISSION | Thiếu quyền hiện hành hoặc cố gán quyền ngoài phạm vi actor |
| 404 | ROLE_NOT_FOUND / USER_NOT_FOUND | Đối tượng không tồn tại |
| 400 | INVALID_REFERENCE | Permission hoặc role không tồn tại/không được gán |
| 409 | PROTECTED_ROLE | Bảo vệ role hệ thống, mặc định hoặc đang sử dụng |
| 409 | LAST_MANAGER | Thao tác làm mất quản trị viên đủ quyền cuối cùng |
| 409 | CONCURRENT_MODIFICATION | Version đã thay đổi, tải lại |
| 409 | DUPLICATE_RESOURCE | Trùng mã role |

Audit và nghiệp vụ hồ sơ tương lai bổ sung mã khi triển khai.
