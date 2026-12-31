# Dự án Mạch Văn — Hệ thống Quản lý Dịch vụ Số hóa và Vòng đời Tài liệu Lưu trữ ứng dụng AI

> **Mô hình vận hành:** Một doanh nghiệp cung cấp dịch vụ số hóa và quản lý tài liệu cho nhiều khách hàng nghiệp vụ (một hệ thống ứng dụng, một CSDL dùng chung; không triển khai multi-tenant). Khách hàng là dữ liệu chủ, dự án/lô và ủy quyền là phạm vi quyền.

---

## 1. Phạm vi nghiệp vụ & quy mô đặc tả

Hệ thống được đặc tả đồng bộ giữa **SRS v4.3**, **FDD v3.3** và **BPMN v2.0**:
- **Quy mô:** 27 phân hệ (M01–M27), 224 yêu cầu chức năng (FR), 1.574 mục phân rã, 30 quy trình nghiệp vụ (QT01–QT30), 18 quy trình con dùng lại (SP01–SP18), 73 điểm kiểm soát (CP01–CP73), 74 ca nghiệm thu (AT) và 20 NFR.
- **3 chế độ dịch vụ:**
  - **D1 — Số hóa theo hợp đồng:** Tiếp nhận giấy tạm thời, số hóa, OCR/biên mục, QC, bàn giao và hoàn trả bản giấy.
  - **D2 — Quản lý / bảo quản theo hợp đồng:** Lưu giữ và quản lý bản giấy/số trong phạm vi, thời hạn và điều kiện bảo mật được giao.
  - **D3 — Hỗ trợ nghiệp vụ lưu trữ chính thức:** Lập hồ sơ, gói chuẩn (SIP/AIP/DIP), luồng duyệt/biên nhận và theo dõi quyết định của chủ thể có thẩm quyền.

### Lộ trình 4 giai đoạn (theo FDD 3.3)

| Giai đoạn | Trọng tâm | Thời gian dự kiến | Số FR | Số mục |
|---|---|---|---|---|
| **GĐ 1** | Lõi dịch vụ và số hóa (tổ chức, quyền, kế hoạch, giao nhận, OCR, metadata, QC, ký/AIP, nghiệm thu, trả giấy) | Tháng 1 – giữa tháng 2/2027 | 134 | 970 |
| **GĐ 2** | Vòng đời lưu trữ (thu nộp, kho, mượn trả, đọc, cấp bản sao, xét hủy, gói SIP/AIP/DIP) | Nửa cuối tháng 2/2027 | 53 | 376 |
| **GĐ 3** | Nền tảng dữ liệu AI & BI (chuyển đổi dữ liệu, Data Lake, tìm kiếm thông minh/hỏi đáp AI, báo cáo BI) | Ba tuần đầu tháng 3/2027 | 26 | 163 |
| **GĐ 4** | Tích hợp và hoàn thiện doanh nghiệp (chi phí/thanh toán dự án, tích hợp thiết bị & giám sát) | Cuối tháng 3 – đầu tháng 4/2027 | 11 | 65 |

---

## 2. Cấu trúc Workspace

```text
MACHVAN/
├── machvan_be/     # Backend API (NestJS 10, TypeScript strict, TypeORM, PostgreSQL 17)
├── machvan_fe/     # Frontend Web App (Next.js 16 App Router, React 19, Tailwind CSS v4, TanStack Query v5)
├── machvan_ai/     # Dịch vụ AI / OCR / IDP (chưa triển khai mã nguồn)
├── machvan_docs/   # Bộ tài liệu đặc tả nghiệp vụ và hướng dẫn trước refactor
├── docs/           # Quy chuẩn kỹ thuật hiện hành (backend/frontend/config)
└── README.md       # Tài liệu tổng quan dự án
```

### Trạng thái triển khai hiện tại

- **`machvan_be/`**
  - Đã cấu hình nền tảng: config chuyên biệt (env → config → module), ResponseInterceptor, Request ID, error response, pagination, Health Check; `AppError`, `HttpExceptionFilter`, `TypeOrmExceptionFilter`, `ValidationPipe`, `ApiResponse`, `@SwaggerDoc`, `BaseEntity` / `VersionedBaseEntity` (`row_version`).
  - Đã triển khai module `auth` (`POST /api/v1/auth/login`, `refresh` bằng HttpOnly cookie + rotation, `logout`, `AuthOriginGuard`, rate limit DB, global `JwtAuthGuard` + `@Public()`), `users` (`UsersService`), và module mẫu `products` (CRUD đầy đủ + optimistic locking + xóa mềm).
- **`machvan_fe/`**
  - Đã setup kiến trúc Feature-based + `components/{ui,common,layout}`, `config/`, `constants/`, `hooks/`, `lib/`, `types/`.
  - Đã triển khai feature `auth` (`login`, `refresh` single-flight + đồng bộ đa tab qua `BroadcastChannel`, `logout`, `AuthGuard`, `GuestOnly`) và feature mẫu `products` (filter, phân trang, xem chi tiết, tạo/sửa/xóa).
- **`machvan_ai/`**
  - Thư mục dành cho dịch vụ AI/OCR, hiện chưa có mã nguồn.

---

## 3. Hướng dẫn chạy nhanh (Local Development)

### Backend (`machvan_be`)

Yêu cầu **Node.js >= 22** và **PostgreSQL 17**.

```bash
cd machvan_be
npm ci
npm run setup:local          # Tạo .env mặc định (chỉ khi chưa có)
docker compose up -d --wait  # Khởi động PostgreSQL local
npm run migration:run        # Chạy migration tạo bảng
npm run dev                  # Chạy API tại http://localhost:3000 (Swagger: /api/docs)
```

Tạo tài khoản hoặc token test nhanh:

```bash
npm run user:create -- admin@machvan.vn
npm run --silent dev:token
```

### Frontend (`machvan_fe`)

```bash
cd machvan_fe
npm ci
npm run dev                  # Chạy Web App tại http://localhost:5173
```

Biến môi trường mặc định trong `machvan_fe/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
```

### Kiểm tra chất lượng

```bash
# Trong machvan_be/
npm run typecheck && npm test && npm run build
npm run test:e2e             # Cần PostgreSQL đang chạy và TEST_DATABASE_URL

# Trong machvan_fe/
npm run typecheck && npm test && npm run build
```

---

## 4. Tài liệu tham chiếu

**[Bộ tài liệu kỹ thuật hiện hành — docs/README.md](docs/README.md)**. Đội phát triển dùng bộ quy chuẩn này khi viết module/feature mới; tài liệu Word hướng dẫn cũ trong machvan_docs được giữ để tham khảo. Ưu tiên quy chuẩn response, pagination và config tại docs khi khác nội dung trước refactor.

### Đặc tả nghiệp vụ và tài liệu trước refactor

| Tài liệu | Nội dung |
|---|---|
| [SRS_Quan_ly_luu_tru_so_AI.md](machvan_docs/SRS_Quan_ly_luu_tru_so_AI.md) | Đặc tả yêu cầu phần mềm (SRS v4.3) — 27 phân hệ, 224 FR, UC/EX/BR/AC |
| [FDD_Phan_ra_chuc_nang_4_giai_doan.docx](machvan_docs/FDD_Phan_ra_chuc_nang_4_giai_doan.docx) | Tài liệu phân rã chức năng 4 giai đoạn (FDD v3.3) — 1.574 mục phân rã |
| [Dac_ta_30_quy_trinh_nghiep_vu_BPMN.docx](machvan_docs/Dac_ta_30_quy_trinh_nghiep_vu_BPMN.docx) | Đặc tả 30 quy trình nghiệp vụ BPMN v2.0 & 18 quy trình con SP01–SP18 |
| [Huong-dan-trien-khai-module-machvan_be.docx](machvan_docs/Huong-dan-trien-khai-module-machvan_be.docx) | Hướng dẫn triển khai lập trình module Backend (`machvan_be`) |
| [huong-dan-trien-khai-feature-frontend.md](machvan_docs/huong-dan-trien-khai-feature-frontend.md) | Hướng dẫn triển khai lập trình feature Frontend (`machvan_fe`) |
| [machvan_be/README.md](machvan_be/README.md) | Hướng dẫn Backend |
| [machvan_fe/README.md](machvan_fe/README.md) | Hướng dẫn Frontend |
