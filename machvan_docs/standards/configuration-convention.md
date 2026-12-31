# Quy chuẩn cấu hình và biến môi trường

Luồng bắt buộc: **.env / deployment env → config → module/service hoặc infrastructure**. Không truy cập process.env hoặc requiredEnv trực tiếp trong controller, service, repository, guard, bootstrap hay script thao tác nghiệp vụ.

## Backend

```text
src/config/
├── env.ts                 # dotenv/config + readEnv, requiredEnv, integerEnv
├── app.config.ts          # NODE_ENV, PORT, swaggerEnabled, secureCookies
├── auth.config.ts         # access/session TTL, origins, secure cookie
├── jwt.config.ts          # secret, issuer, audience, sign/verify options
├── database.config.ts     # DATABASE_URL
├── test.config.ts         # TEST_DATABASE_URL (chỉ test)
└── validation.schema.ts   # validateEnv trước NestFactory
```

Config functions typed, không tạo kết nối; parser ở env.ts. Cả TypeORM CLI và backend dùng databaseConfig qua databaseOptions. JWT module dùng jwtOptions từ jwt.config; AuthService/AuthOriginGuard/AuthController dùng authConfig; main/bootstrap dùng appConfig. Không cache env toàn cục tại thời điểm import để test có thể cấu hình DB/schema riêng. Khi thay đổi env triển khai, khởi động lại backend. Test được ghi đè process.env trong fixture, phải đọc qua test config; unit test phục hồi env sau khi đổi.

| Biến | Nơi đọc | Mặc định/điều kiện |
|---|---|---|
| NODE_ENV | app.config | development/test/staging/production; production tắt Swagger, staging/production dùng secure cookie |
| PORT | app.config | 3001; số nguyên 1–65535 |
| DATABASE_URL | database.config | URL PostgreSQL bắt buộc; SSL qua URL/thiết lập hạ tầng |
| DB_POOL_SIZE | database.config | 10; 1–100 |
| DB_CONNECT_TIMEOUT_MS | database.config | 5000 |
| DB_STATEMENT_TIMEOUT_MS | database.config | 30000 |
| TRUST_PROXY_HOPS | app.config | 0; đặt số hop khi có reverse proxy tin cậy |
| JWT_SECRET | jwt.config | bắt buộc, ít nhất 32 byte; production không dùng mẫu hoặc ký tự lặp |
| JWT_ISSUER | jwt.config | bắt buộc |
| JWT_AUDIENCE | jwt.config | bắt buộc |
| AUTH_ACCESS_TTL_SECONDS | auth.config | 900; số nguyên 1–31536000 |
| AUTH_SESSION_TTL_SECONDS | auth.config | 604800; số nguyên 1–31536000 |
| AUTH_ALLOWED_ORIGINS | auth.config | localhost:3000,localhost:5173 khi dev; rỗng mặc định staging; production bắt buộc khai báo; danh sách URL origin chính xác |
| TEST_DATABASE_URL | test.config | bắt buộc cho E2E, không bắt buộc khi chạy app |
| POSTGRES_PORT | Docker Compose | 5432 |
| POSTGRES_PASSWORD | Docker Compose | bắt buộc nếu chạy Compose |

Docker Compose dùng biến môi trường trực tiếp để khởi động PostgreSQL; không phải mã nghiệp vụ. `.env.example` giữ tên biến hiện có; không cần migration hoặc đổi cấu hình cũ.

### Ví dụ

```ts
// config/app.config.ts
const port = integerEnv('PORT', 3001, 1, 65535);

// main.ts
const { port } = appConfig();
await app.listen(port);

// infrastructure/database/options.ts
const { url } = databaseConfig();
```

Thêm config mới (ví dụ Storage): khai báo env trong .env.example, parser/validation tại config/storage.config.ts, module gọi storageConfig(); chỉ require khi hạ tầng thực sự được sử dụng, tài liệu hóa và unit test. Không thêm secret thật vào docs hoặc commit.

## Frontend

`config/api.config.ts` là nơi đọc trực tiếp `process.env.NEXT_PUBLIC_API_URL` (literal access để Next.js thay thế khi build). `siteConfig.apiBaseUrl` lấy từ apiConfig; HTTP client và apiClient dùng apiConfig. Mặc định http://localhost:3001/api/v1. Public variable được đưa vào client bundle lúc build, không đặt secret vào NEXT_PUBLIC_*. Khi đổi URL production, build lại frontend. HTTP/S URL được kiểm tra, chuẩn hóa; timeout HTTP dùng chung 20 giây. Không đọc env trực tiếp trong feature/service/component.

## Kiểm tra

Backend test Config kiểm tra default/typed range, required values, production/staging, validation startup và không có process.env bên ngoài src/config/env.ts. Đối chiếu env mẫu, chạy typecheck, unit, E2E và build trước khi merge.
