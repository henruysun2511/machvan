# Triển khai RBAC động

## Nâng cấp database đã có dữ liệu

1. Sao lưu PostgreSQL và xác nhận có thể phục hồi; dừng BE/FE cũ để tránh code cũ truy cập cột users.role trong lúc migrate.
2. Pull cùng một commit chứa BE, FE và docs. Cài npm ci ở mỗi app.
3. BE: `npm run migration:run`, hoặc production `npm run build` rồi `npm run migration:run:prod`. Migration chuyển users.role sang user_roles, tạo danh mục và grant ban đầu; không đổi id, mật khẩu, session, sản phẩm, owner, audit cũ.
4. Kiểm tra tổng tài khoản/role đã gán, 5 vai trò seed, quyền sản phẩm, tài khoản admin có đủ quyền. Không mặc định email admin.
5. Build và khởi động BE/FE cùng phiên bản, xác nhận login, /auth/me, route /admin và /admin/products, trang quản trị RBAC /admin/roles, /admin/permissions, /admin/users.
6. Backend không tương thích với app cũ sau khi cột role bị bỏ. Rollback: dừng app và dùng backup đã kiểm chứng; migration down chỉ hỗ trợ DB chưa đổi cấu hình RBAC (từ chối nếu có custom role, role version thay đổi, nhiều/không role hoặc audit RBAC). Không ép revert mất dữ liệu. Giữ backup trước nâng cấp.

## Khởi tạo tài khoản

```sh
# Password nhập qua stdin/terminal, không truyền password qua tham số
npm run user:create -- <email> <uuid> admin
npm run user:create -- <email>
# Chỉ dùng cho phục hồi nếu không còn tài khoản có đủ quyền quản trị
npm run rbac:bootstrap-admin -- <user-uuid> <role-code>
```

Role code truyền vào phải tồn tại và active trong DB; bỏ qua code dùng default role trong DB. CLI là quyền vận hành máy chủ, không được public qua HTTP. Bootstrap không tạo quyền mới, role chọn phải có đủ bộ quyền quản trị; chỉ chạy nếu không tồn tại người quản trị đủ quyền. Nếu danh mục/grants bị hỏng do chỉnh DB trực tiếp, DBA phục hồi từ backup đã kiểm chứng.

## Kiểm thử

- BE: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`; E2E: cấu hình TEST_DATABASE_URL trỏ DB riêng, `npm run test:e2e`. Test schema cô lập, không trỏ production.
- FE: `npx next typegen`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`; browser smoke dùng hai tài khoản disposable: A có role admin seed, B role mặc định.
- Test migration nâng cấp từ tài khoản cũ, union nhiều vai trò, custom role, 403 không có quyền, cấp/thu hồi ngay trên token cũ, phiên bản cũ 409, không tự nâng quyền, bảo vệ quản trị cuối, audit, owner isolation và toàn bộ Product/Auth regression.
- Sau triển khai, kiểm tra UI menu, URL trực tiếp, nút CRUD, thay quyền trong tab khác (focus hoặc chờ tối đa 30 giây để UI cập nhật; backend từ chối ngay request mới).

Xem [API và nguyên tắc phân quyền](../standards/authorization-audit.md).
