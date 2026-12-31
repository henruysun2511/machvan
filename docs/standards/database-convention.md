# Quy chuẩn cơ sở dữ liệu

Database hiện tại PostgreSQL 17, TypeORM. Mô hình single-tenant dự kiến của đồ án: tổ chức/khách hàng/dự án là phạm vi nghiệp vụ, không tự coi user_id là tenant_id.

## Entity và migration

- BaseEntity cung cấp UUID, created_at, updated_at kiểu timestamptz. VersionedBaseEntity thêm row_version (khởi đầu 1) cho bản ghi cần kiểm soát sửa đồng thời. Không ép User/AuthSession hiện hữu kế thừa hoặc đổi schema vô cớ.
- Tên bảng, cột, constraint snake_case; dùng UUID cho định danh theo thiết kế. Trường tiền nguyên lớn có thể lưu bigint và truyền string như price_vnd của Product.
- Entity phải có constraint/check/unique/FK phù hợp nghiệp vụ; DTO bảo vệ đầu vào nhưng DB phải bảo vệ tính toàn vẹn khi concurrent.
- Đăng ký entity, migration trong infrastructure/database/options.ts. Nest và CLI dùng cùng databaseConfig → databaseOptions. synchronize=false, migrationsRun=false; migration tường minh.
- Viết up/down có thể kiểm tra, tránh drop/truncate dữ liệu production. Với migration không thể đảo ngược an toàn, ghi rõ backup và kế hoạch chuyển đổi. Không sửa migration đã triển khai.

## Transaction và optimistic locking

Service xác định transaction cho bước nghiệp vụ cần atomic. Mọi repository tham gia dùng cùng EntityManager trong transaction. Không gọi dịch vụ mạng lâu trong transaction nếu có thể tách ra; xử lý idempotency theo nghiệp vụ.

Product mẫu: PATCH/DELETE có row_version. Repository đưa id, user_id, row_version, deleted_at vào điều kiện UPDATE/softDelete; nếu affected=0 sau kiểm tra tồn tại, trả 409 phiên bản xung đột. Unique index trên (user_id, sku) với deleted_at IS NULL bảo vệ khi concurrent. Không dùng read-then-write không có điều kiện version. Không tự retry cập nhật phiên bản cũ.

## Soft delete / dữ liệu nhạy cảm

Product dùng deleted_at; truy vấn thông thường bỏ bản ghi đã xóa. Các module hồ sơ/tài liệu phải bổ sung quy trình xét hủy, thẩm quyền, thời hạn bảo quản, audit và toàn vẹn riêng, không coi soft-delete là tiêu hủy hợp lệ. Truy vấn quyền dựa trên server đã xác thực và điều kiện phạm vi thực tế. Không ghi dữ liệu thật vào fixtures.

## Kiểm tra

`npm run migration:run`, `npm run migration:revert` chỉ trên DB phát triển/test hoặc môi trường có kế hoạch được phê duyệt. E2E dùng schema ngẫu nhiên riêng và dọn sau test; kiểm tra chạy lên/xuống/lên, constraint, concurrency và ownership. Xem [Testing](../guides/testing-guide.md).
