# Hướng dẫn kiểm thử

## Công cụ và phạm vi

| Nhóm | Công cụ | Vị trí |
|---|---|---|
| Backend Unit | Jest + ts-jest | machvan_be/test/unit |
| Backend HTTP / E2E | Jest, Supertest and PostgreSQL 17 | machvan_be/test/e2e |
| Frontend Unit | Vitest, Testing Library, jsdom | machvan_fe/test/unit |
| Typecheck/build | tsc / Next build | từng project |
| CI | GitHub Actions với PostgreSQL test riêng | .github/workflows/ci.yml |

Backend Unit gồm DTO, ProductService, AuthService, JwtAuthGuard, HTTP contract, config. HTTP contract test dùng Nest app nhỏ không cần database; E2E dùng AppModule và PostgreSQL thật. Không gọi unit test là E2E.

## Chạy

```sh
cd machvan_be
npm ci
npm run typecheck
npm test
npm run test:e2e
npm run build
```

E2E cần TEST_DATABASE_URL đến PostgreSQL test có quyền tạo schema; không dùng production DB. Mỗi suite tạo schema ngẫu nhiên, áp dụng migration, thực hiện HTTP request và dọn schema. Product test cũng kiểm tra undoLastMigration rồi run lại. Test fixture ghi đè env để cô lập database/JWT, đọc URL qua test.config. Không in secret ra log.

```sh
cd machvan_fe
npm ci
npm run typecheck
npm test
npm run build
```

## Regression checklist

| Nhóm | Kịch bản |
|---|---|
| Auth | login đúng/sai, refresh rotation, reuse cũ, logout, revoked session, invalid origin |
| Products | CRUD, filter/search/sort, phân trang, owner isolation, soft-delete, trùng SKU |
| Concurrency | hai update cùng version, hai create trùng SKU, stale update |
| Validation | trường dư, sai format, PATCH null/false/zero, field_errors |
| Common | HTTP status đúng, success/error envelope, request ID, 204, file, skip/double-wrap, pagination rỗng |
| DB filter | constraint violation, xung đột, không lộ raw SQL |
| Config | required env, default, port/TTL/origin invalid, secure cookies, env boundary |
| Swagger | API docs, request/response model, cookie security scheme, 204 body rỗng |
| Health | live/ready trên database test |
| Frontend | auth state/refresh concurrent, product request types, legacy/new pagination, schema |

Khi thêm module: unit test quy tắc và mapper; E2E ít nhất success, invalid input, unauthorized, forbidden hoặc ngoài scope, not found, duplicate/concurrency nếu áp dụng. Với lỗi hệ thống, không giả định 401; xác nhận error response/request ID. Test dùng dữ liệu giả không có thông tin cá nhân thật.

## Manual smoke test

Khởi động BE/FE, dùng tài khoản test. Kiểm tra login, refresh sau khi reload, list/search/filter/paging, create/edit/delete, form lỗi, xung đột row_version, logout. Kiểm tra Network panel xác nhận method/status, response và cookie. Không dùng DevTools để sửa state thay vì kiểm thử UI thực.

## CI

Workflow có hai job backend và frontend, chạy typecheck, test, build, backend E2E với PostgreSQL 17 service. CI không tự deploy. Kiểm tra trạng thái run trên GitHub trước khi merge; local pass không đồng nghĩa CI pass. ESLint/Prettier chưa là CI gate.

## Quality gates sau shared core

Cả BE/FE: npm run lint, npm run format:check, npm run typecheck, npm test, npm run build. Dùng npm run format để chuẩn hóa source/test. Backend E2E kiểm tra PostgreSQL riêng; FE npm run test:browser dùng Playwright và hai tài khoản test riêng (SMOKE_EMAIL_A, SMOKE_EMAIL_B, SMOKE_PASSWORD). Cần chạy BE 3001/FE 3000, đã migrate database test và cài Chromium (npx playwright install chromium trong machvan_fe). CI browser-smoke tạo PostgreSQL và hai tài khoản disposable, không dùng dữ liệu thật.
