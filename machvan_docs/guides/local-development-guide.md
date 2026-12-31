# Chạy Mạch Văn Local Development

## Điều kiện

- Node.js >= 22, npm.
- PostgreSQL 17 hoặc Docker Compose để khởi động PostgreSQL dev.
- Git, terminal. Backend cổng 3001, frontend cổng 3000 mặc định.

## Backend

```sh
cd machvan_be
npm ci
npm run setup:local
docker compose up -d --wait
npm run migration:run
npm run dev
```

setup:local tạo .env với quyền file hạn chế và giá trị ngẫu nhiên, dùng flag wx nên sẽ báo lỗi nếu file đã tồn tại; không chạy lại để ghi đè. Nếu đã có PostgreSQL riêng, tạo .env từ .env.example với DATABASE_URL và JWT config hợp lệ, bỏ compose. Không dùng DB production hoặc chia sẻ JWT_SECRET.

Các cấu hình mặc định/required: [Configuration Convention](../standards/configuration-convention.md). API http://localhost:3001/api/v1; Swagger http://localhost:3001/api/docs (legacy /docs vẫn có). Kiểm tra /api/v1/health/live và /api/v1/health/ready. Swagger bị tắt khi NODE_ENV=production.

Tạo tài khoản test, nhập mật khẩu qua prompt (12–256 ký tự):

```sh
npm run user:create -- admin@machvan.vn <uuid> admin
```

Thay <uuid> bằng UUID mới; email không tự quyết định quyền. Để tạo tài khoản có role mặc định, bỏ UUID và code role.

Tạo token local nếu cần thử Swagger: `npm run --silent dev:token`. Chỉ dùng với database phát triển; production bị chặn.

## Frontend

```sh
cd machvan_fe
npm ci
npm run dev
```

Nếu cần đổi URL, tạo .env.local từ .env.example:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

Mở http://localhost:3000/auth/login và dùng tài khoản ở trên. Origin frontend cần khớp allowlist BE. Không đưa backend secret vào Next.js.

## Lệnh thường dùng

| Backend | Frontend |
|---|---|
| npm run dev | npm run dev |
| npm run typecheck | npm run typecheck |
| npm test | npm test |
| npm run test:e2e | npm run test:watch |
| npm run build && npm start | npm run build && npm start |
| npm run migration:run | Không có migration |

E2E cần TEST_DATABASE_URL trỏ DB test riêng. Thư mục .env, .env.local và output build không commit; không log URL chứa mật khẩu.

## Lỗi thường gặp

- Missing environment variable: kiểm tra .env và tên biến, sửa qua config liên quan nếu thêm biến mới.
- PORT đã dùng: đổi PORT và NEXT_PUBLIC_API_URL, origin nếu đổi cổng frontend.
- DB connection refused: kiểm tra Docker/PostgreSQL, port và health, không reset/mất dữ liệu để sửa.
- 401: kiểm tra session/issuer/audience và token; 403: kiểm tra quyền/Origin; 500/503: xem log bằng request_id.
- Khi pull bản RBAC động: backup và chạy migration mới trước khi khởi động BE/FE. Xem [RBAC migration](rbac-migration-guide.md).

Quản trị vai trò tại /admin/roles, /admin/permissions, /admin/users nếu được cấp quyền. Xem [RBAC](rbac-migration-guide.md) để tạo tài khoản admin rõ ràng.
