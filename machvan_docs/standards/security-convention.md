# Quy chuẩn bảo mật

## Đã triển khai

- Password hash Argon2; không trả password_hash trong API.
- JWT HS256 với JWT_SECRET ít nhất 32 byte, issuer/audience bắt buộc. Access TTL mặc định 900 giây và không vượt hạn session; CLI dev token dùng mặc định signOptions 3600 giây. Không dùng token dev ở production.
- Refresh token ngẫu nhiên, lưu hash SHA-256 trong auth_sessions, rotation trong transaction; token cũ không được tái sử dụng. Session mặc định 604800 giây.
- Cookie machvan_refresh HttpOnly, SameSite=lax, path /api/v1/auth, secure trong production/staging hoặc request secure. Frontend dùng withCredentials; access token giữ trong Zustand, refresh token không xuất hiện ở response JSON.
- Global JwtAuthGuard kiểm tra token và session đang hoạt động; Public cho login/refresh/logout và Health. Logout dùng refresh cookie hoặc bearer hợp lệ, vẫn qua Origin guard. Lỗi truy xuất DB không bị đổi nhầm thành 401. Logout thu hồi session.
- AuthOriginGuard và CORS allowlist theo AUTH_ALLOWED_ORIGINS; rate limit đăng nhập/refresh ở PostgreSQL.
- Product giới hạn truy vấn theo tài khoản; dữ liệu tài khoản khác trả 404. Đây là ownership mẫu, chưa phải RBAC toàn hệ thống.
- Global validation, parameterized query và allowlist sort, error filter làm sạch lỗi kỹ thuật. Request ID phục vụ truy vết; log kỹ thuật chỉ ghi route template, status, method, thời gian, mã request.

## Quy chuẩn khi triển khai

- Secret chỉ ở biến môi trường backend qua config, không commit .env; không đưa JWT_SECRET hay DATABASE_URL vào NEXT_PUBLIC_*. Không ghi access/refresh token, mật khẩu, SQL thô hoặc nội dung tài liệu vào log.
- Dùng HTTPS, cấu hình reverse proxy đúng với TRUST_PROXY_HOPS theo cấu hình (mặc định 0); điều chỉnh theo hạ tầng được triển khai, không tin header chuyển tiếp từ nguồn không kiểm soát. CORS chỉ allow origin xác định, không wildcard kèm cookie.
- Validate quyền server-side theo từng hành động và tài nguyên; UI ẩn nút không phải kiểm soát quyền. Không tin user_id/role/permission từ client.
- File upload/preview/download của hồ sơ cần kiểm tra loại/kích thước/quyền, storage private, scanning và cấp URL giới hạn phù hợp khi module được xây dựng. Không bật tất cả hạ tầng nếu chưa dùng.
- Health public chỉ báo trạng thái, không lộ thông tin DB. Swagger tắt production theo appConfig hiện tại.

## Chưa triển khai

Đã có RBAC động nhiều vai trò, 5 vai trò seed, guard permission và audit CRUD/RBAC (xem [Authorization & Audit](authorization-audit.md)). Permission chi tiết theo nghiệp vụ, phạm vi phòng ban/dự án/ủy quyền/mức độ mật, audit UI và quy trình hồ sơ nhạy cảm là phần triển khai riêng theo đặc tả. Audit Log khác Application Log; thiết kế retention, quyền đọc, chống chỉnh sửa, dữ liệu tối thiểu và lưu vết theo nghiệp vụ. Không thay đổi quyền của tài khoản hiện tại khi chưa có kế hoạch migrate và test.

## Kiểm thử bắt buộc

Thiếu/sai/hết hạn token, refresh reuse, logout, Origin không cho phép, lỗi DB khi check session, vượt phạm vi tài nguyên, validation và không lộ chi tiết lỗi. Với mỗi quyền RBAC mới, thêm 401/403/404 theo policy và test từng quyền.
