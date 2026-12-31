# Triển khai bản shared core (lịch sử trước RBAC động)

1. Backup DB và xác nhận cấu hình. .env hiện hữu không bị ghi đè: frontend mặc định 3000, backend 3001; chỉnh PORT và NEXT_PUBLIC_API_URL cho khớp. Origin vẫn chấp nhận 5173 khi phát triển để hỗ trợ client cũ; production bắt buộc allowlist.
2. Backend: npm ci; npm run migration:run (production: npm run build và npm run migration:run:prod) trước khi chạy code mới. Migration thêm cột role và bảng audit; giữ dữ liệu CRUD cũ. Tài khoản mặc định editor; không tự nâng admin.
3. Frontend: npm ci; npm run build và triển khai đồng thời BE/FE. Giữ alias pagination cũ cho client chưa cập nhật. Logout cookie-only thành công 204, client bearer cũ vẫn dùng được khi token hợp lệ.
4. Kiểm tra npm run typecheck, npm test, npm run build ở hai app. Backend npm run test:e2e với TEST_DATABASE_URL là DB test riêng. Test bao gồm migration up/down/up, owner isolation, nhật ký CRUD, auth cookie logout và schema OpenAPI. Frontend thêm cache/revision/logout race/URL/retry tests.
5. Rollback app về bản trước, giữ schema additive nếu cần bảo toàn audit. Không chạy revert migration mới nếu chưa sao lưu/duyệt: revert xóa bảng audit và cột role.

**Lưu ý phiên bản mới:** RBAC động thay cột users.role; không dùng hướng dẫn rollback additive phía trên cho migration 1798000000003. Thực hiện [quy trình RBAC](rbac-migration-guide.md).
