# Phân quyền động (RBAC) và nhật ký nghiệp vụ

## Mô hình dữ liệu

Migration `1798000000003-dynamic-rbac` thay cột `users.role` bằng phân quyền nhiều vai trò:

| Bảng | Vai trò |
|---|---|
| roles | Mã, tên, mô tả, trạng thái, system/default, version |
| permissions | Danh mục mã hành động thực tế, phân hệ, tên, is_privileged |
| user_roles | N–N tài khoản–vai trò, khóa chính ghép |
| role_permissions | N–N vai trò–quyền, khóa chính ghép |
| users | authorization_version để kiểm tra thay đổi quyền |
| audit_events | Actor, action, resource, thời gian, details tối thiểu |

Migration chuyển **đúng** vai trò cũ của từng tài khoản; 5 vai trò ban đầu giữ products:read/write. Vai trò admin ban đầu có thêm quyền quản lý RBAC. Tài khoản tạo mới nhận vai trò mặc định đang hoạt động trong DB qua trigger (editor ban đầu); không tự nâng admin từ email. Đây là dữ liệu khởi tạo một lần, không phải mapping runtime. Không chạy seed ghi đè quyền đã cấu hình. Các mã permission cố định trong source chỉ định hành động API, không quy định vai trò nào được quyền đó.

## Luồng xác thực và quyền

JWT chỉ chứa định danh tài khoản/phiên. JwtAuthGuard xác thực phiên đang hoạt động; AuthorizationGuard truy vấn union quyền từ tất cả vai trò active tại thời điểm request. Không cache grants trong JWT/BE; không bypass theo tên admin. Endpoint phải sử dụng `@Public()`, `@AuthenticatedOnly()` hoặc `@RequirePermissions(Permission.X)`; thiếu metadata bị 403. Tất cả quyền khai báo (class + handler) đều phải thỏa. Repository nghiệp vụ tiếp tục lọc phạm vi bản ghi (owner đối với Products). Không tin permission từ FE.

Login, refresh và GET /api/v1/auth/me cung cấp user gồm id, email, roles (id/code/name), permissions (string[]), authorization_version và role (mã vai trò active đầu tiên theo thứ tự code hoặc null, chỉ để tương thích hiển thị). Không dùng role cũ để phân quyền.

## API quản trị

Tiền tố /api/v1; tất cả thành công dùng response envelope chuẩn (trừ DELETE 204), danh sách dùng data.items/data.pagination. Query list: page, page_size (tối đa 100), search.

| HTTP | Endpoint | Permission | Body |
|---|---|---|---|
| GET | /auth/me | AuthenticatedOnly | — |
| GET | /roles | roles:read | — |
| POST | /roles | roles:write | code, name, description? |
| PATCH | /roles/:id | roles:write | name, description, is_active, version |
| DELETE | /roles/:id | roles:delete | version (JSON body) |
| PUT | /roles/:id/permissions | roles:assign-permissions | permission_ids: UUID[], version |
| GET | /permissions | permissions:read | — |
| GET | /users | users:read | — |
| PUT | /users/:id/roles | users:assign-roles | role_ids: UUID[], version (= authorization_version) |

PUT thay toàn bộ tập gán, mảng rỗng thu hồi toàn bộ; không tự retry khi 409. Không tạo permission tùy ý: khi thêm API nghiệp vụ, thêm mã trong BE/FE (nếu cần), migration INSERT permission mới, test deny-by-default. Để tránh tự nâng quyền, grant đầu tiên cho mã mới phải được duyệt và thêm bằng migration dữ liệu rõ ràng vào một role được ủy quyền; sau đó quản trị viên đã có quyền mới có thể phân phối qua API. Nếu mọi tài khoản mất một quyền, khôi phục theo migration dữ liệu được duyệt/backup. Không cấp tự động quyền module mới cho admin hay các role khác.

## Ràng buộc an toàn

- Code role immutable; mã định danh unique trong DB. Vai trò hệ thống hoặc mặc định không được xóa/vô hiệu hóa; role đang gán không được xóa. Không cấp permission is_privileged cho role mặc định. Có thể tạo, sửa, xóa hoặc vô hiệu hóa vai trò tùy chỉnh theo quyền.
- Gán/sửa/xóa role chỉ với quyền hiện có của chính actor: phải có toàn bộ quyền hiện tại và quyền được yêu cầu của role đích; áp dụng cả cấp vai trò cho người dùng. Không tin mã vai trò admin. Vai trò bị vô hiệu hóa không cấp quyền.
- Mutation tuần tự bằng PostgreSQL advisory transaction lock, kiểm tra lại quyền actor trong transaction, kiểm tra version, cập nhật version, ghi audit cùng transaction. Không cho phép làm mất tài khoản active cuối cùng có đủ bộ quyền quản trị (roles:read/write/assign-permissions, permissions:read, users:read/assign-roles). Nếu chưa có quản trị viên, bootstrap bằng CLI tin cậy; không tự cấp từ request. Không chỉnh bảng RBAC trực tiếp ngoài migration/khôi phục có kiểm soát.
- Phiên đang đăng nhập bị thu hồi quyền ngay ở request BE tiếp theo. Request đã qua guard trước thời điểm thu hồi có thể hoàn tất. FE tự đồng bộ khi login/refresh, focus, mỗi 30 giây và lỗi FORBIDDEN_PERMISSION; thay quyền tăng revision và xóa query cache. Không tự gửi lại mutation 403.

## Nhật ký

Thay đổi Product và RBAC ghi actor_id, action, resource_type, resource_id, created_at, details (ID quyền/vai trò trước/sau, metadata tối thiểu nếu cần). Không lưu token, mật khẩu, request body hay tài liệu. Thao tác thất bại rollback, không tạo success audit. Request log và application error log tách riêng, gắn request_id.

## Phạm vi

RBAC là kiểm soát theo hành động, không thay thế ABAC/ACL, dữ liệu phòng ban/dự án/hồ sơ, mức độ mật, ủy quyền, retention/audit UI, quy trình nghiệp vụ 27 phân hệ. Các phần đó triển khai theo SRS/FDD/BPMN, không mặc định admin bypass.

## Tổ chức mã nguồn theo Products

RBAC dùng cùng convention với module mẫu Products:

- Backend `modules/authorization`: controller theo tài nguyên, DTO riêng trong `dto/request` và `dto/response`, TypeORM entities, repositories, service, mapper, constants, exceptions. Repository trả bản ghi dữ liệu; mapper chọn trường response và chuẩn hóa phân trang. Truy vấn tổng hợp quyền và advisory lock giữ trong repository để đảm bảo atomicity và current-DB grants.
- Frontend `features/authorization`: mỗi view, table, dialog có file riêng; `hooks/` xử lý filter debounce, `queries/` quản lý query key theo revision và mutation, `services/` quản lý HTTP/AbortSignal và bóc response, `schemas/` dùng Zod + React Hook Form, `types/` khai báo DTO, `index.ts` là public feature entry. Không gọi API hay tạo React Query trực tiếp trong component.
- Dùng lại Button, Dialog, ConfirmDialog, FormField, Table, Pagination, PageHeader, các trạng thái tải/lỗi/rỗng, error helper và permission hooks cùng Products.
- Đợt chỉnh cấu trúc không đổi bảng, migration, endpoint, permission code, field version hay HTTP status. DELETE role tiếp tục nhận version trong JSON body để tương thích client đã phát hành.

### Ranh giới module

- Backend: `modules/authorization`, `AuthorizationModule` export `AuthorizationProfileService`; Auth và guard không gọi repository nội bộ trực tiếp. Các controller dùng `UuidParamPipe` chung với Products.
- Frontend: `features/authorization` chứa PermissionGuard, Can (file can.tsx riêng), usePermission, useAuthorizedNavigation, ForbiddenView, AuthorizationInitializer và đồng bộ profile qua service. AuthInitializer chỉ quản lý vòng đời phiên; app/providers.tsx lắp ghép hai initializer. Menu và /admin dùng cùng hook lọc quyền.
- Giữ nguyên URL API, mã quyền, bảng DB, migration, mã lỗi và lệnh bootstrap hiện có; RBAC là mô hình, không phải tên module.
