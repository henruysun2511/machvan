# Phân quyền và nhật ký nghiệp vụ

Migration 1798000000002 thêm role vào users (admin, quantri, pm, qc, editor) và bảng audit_events. Tài khoản hiện có mặc định editor theo nguyên tắc quyền tối thiểu. Không tự nâng quyền từ email. CLI user:create -- <email> [uuid] [role] hỗ trợ role rõ ràng; cần UUID khi truyền role. Việc đổi role tài khoản hiện hữu thuộc quy trình quản trị DB được phê duyệt, chưa có API/UI quản lý.

JwtAuthGuard xác thực phiên. AuthorizationGuard chạy sau đó và đọc role đang hoạt động từ DB khi endpoint có @Roles hoặc @RequirePermissions. Class/handler roles cùng áp dụng; permission phải thỏa toàn bộ. Không coi frontend là rào bảo mật. Mọi module vẫn cần kiểm tra phạm vi bản ghi ở repository.

Các quyền mẫu products:read và products:write được cấp cho cả năm role để không thay đổi CRUD theo chủ sở hữu đang có. Danh sách quyền nghiệp vụ lưu trữ sẽ bổ sung khi triển khai phân hệ theo SRS/FDD; không mặc định admin bypass owner check.

AuditEvent lưu actor_id, action, resource_type, resource_id, created_at. ProductRepository ghi product.create/update/delete trong cùng transaction với thay đổi dữ liệu; lỗi ghi audit làm rollback thao tác. Thao tác xung đột hoặc bị từ chối không tạo success audit. Không lưu nội dung tài liệu, token, mật khẩu hay request body. Request log và application error log tách riêng, gắn request_id.

Chưa có audit UI, retention policy, chống sửa/xóa audit cấp DB, audit đăng nhập thất bại hoặc nhật ký nghiệp vụ ngoài Products; không tuyên bố đáp ứng đầy đủ yêu cầu lưu trữ/pháp lý từ lớp nền này.
