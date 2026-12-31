# Vòng đời phiên đăng nhập

- Backend giữ refresh token HttpOnly, SameSite=Lax, Secure theo môi trường; DB chỉ lưu hash. Access token ở Zustand memory, không lưu localStorage.
- Login/refresh/logout đi qua HTTP client riêng, không gọi interceptor refresh đệ quy. Request nghiệp vụ ghi revision ngay khi gửi; response hoặc retry thuộc revision cũ bị từ chối.
- Session store tăng revision khi đổi người dùng, quyền/vai trò hoặc kết thúc phiên. Hủy query đang chạy, clear QueryClient, remount vùng được bảo vệ và scope query key. Mutation callback kiểm tra revision.
- Login, refresh và logout được tuần tự trong tab; trình duyệt hỗ trợ Web Locks tuần tự giữa tab. BroadcastChannel đồng bộ Login/Logout. Trình duyệt thiếu Web Locks/BroadcastChannel không được bảo đảm phối hợp đa tab hoàn toàn.
- Logout xóa trạng thái cục bộ ngay, đánh dấu sessionStorage (chỉ cờ, không có token) để reload không khôi phục phiên khi request thất bại. Đăng nhập chủ động thành công xóa cờ; tab nhận broadcast LOGIN sẽ đồng bộ phiên mới.
- POST /api/v1/auth/logout: origin guard áp dụng, thu hồi theo refresh cookie hoặc bearer hợp lệ, idempotent 204, xóa cookie. Access token hết hạn không cản logout bằng cookie. Nếu mất mạng, UI báo chưa xác nhận server; server có thể vẫn còn phiên tới khi thu hồi/hết hạn.
- Các request đã được server chấp nhận trước logout không thể hoàn tác bởi hủy query phía client.

- Login/refresh và GET /auth/me trả role(s), permissions, authorization_version từ DB; JWT không mang grants. [RBAC](../standards/authorization-audit.md).
