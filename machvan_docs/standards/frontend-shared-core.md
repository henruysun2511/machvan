# Frontend shared core

- lib/http.ts dùng cho auth; lib/api-client.ts dùng các API nghiệp vụ. Timeout 20 giây; config/api.config.ts là nơi duy nhất đọc NEXT_PUBLIC_API_URL. Không ép Content-Type JSON cho FormData. Axios tự đặt boundary.
- ApiError chuẩn hóa status/code/fieldErrors/requestId; không dùng message kỹ thuật từ lỗi mạng. applyFormApiError chỉ map trường đã biết, có root error. Mutation form không toast lỗi trùng.
- Query retry tối đa một lần với lỗi mạng/5xx, không tự retry 4xx/mutation. Retry sau 401 được xử lý ở interceptor và chỉ với revision hiện hành.
- Product dialog khi row_version conflict yêu cầu đóng, tải lại và mở dữ liệu mới; không tự ghi đè. Delete conflict đóng dialog sau thông báo.
- Dialog dùng HTML dialog showModal, tiêu đề liên kết, Escape, focus return; không đóng trong lúc mutation pending. FormField liên kết label, lỗi và aria-invalid với đầu vào.
- Các UI cho tài liệu, cây thư mục, upload, metadata triển khai khi có use case cụ thể. API types vẫn khai báo TypeScript thủ công; kiểm tra contract thông qua backend HTTP/OpenAPI và frontend service tests.

- Quyền lấy từ hồ sơ auth hiện hành. usePermission/Can/PermissionGuard và useAuthorizedNavigation trong authorization kiểm tra mã hành động, không role code. AuthorizationInitializer quản lý chu kỳ đồng bộ profile, focus và callback 403; AuthInitializer chỉ quản lý phiên. 403 FORBIDDEN_PERMISSION kích hoạt sync /auth/me, không retry mutation. RBAC dùng version để phát hiện xung đột; đóng dialog và mở dữ liệu mới nếu 409.

## Style và trạng thái dùng chung

Các primitive, layout và state được chuẩn hóa theo machvan_ui; xem [Design system](design-system.md), [UI component guide](../guides/ui-component-guide.md). Các state query có retry bằng refetch thật; không thay đổi API contract.
