# Hướng dẫn chuyển đổi API Response v1

## Thay đổi đã thực hiện

| Nội dung | Cũ | Mới |
|---|---|---|
| Success | success/statusCode/message/data/timestamp | giữ nguyên + request_id |
| Error | code/message/field_errors?/details? | bổ sung success=false, statusCode, data=null, timestamp, request_id |
| Danh sách Product | data.items + các trường phân trang phẳng | data.items + data.pagination; giữ alias phẳng deprecated |
| Controller | ApiResponse.success thủ công | ResponseInterceptor + ResponseMessage |
| Swagger | /docs | /api/docs; giữ /docs |
| Env | đọc rải rác ở bootstrap/main/options | config chuyên biệt; tên biến không đổi |

URL /api/v1, cookie path /api/v1/auth, status, data DTO, mã lỗi Product/Auth, row_version, soft delete và DELETE/logout 204 giữ nguyên. Đợt response migration ban đầu không đổi DB schema; đợt shared core sau đó có migration role/audit, xem [hướng dẫn](shared-core-migration.md).

## Chuyển đổi frontend

- Dùng ApiSuccessPayload<T> cho HTTP success, ApiErrorPayload cho lỗi Axios (còn chấp nhận error cũ). ApiResponse<T> là union contract chính thức. Không lấy result.data.data từ response error.
- Service list Product dùng normalizePagination, hỗ trợ cả old flat và nested; UI chỉ đọc data.pagination. Module mới không dùng aliases.
- Giữ cơ chế refresh single-flight, không refresh khi 403/5xx, không parse 204 hay file như JSON.
- Khi đổi NEXT_PUBLIC_API_URL, dùng api.config.ts/site config; không đọc env ngoài config.

## Triển khai an toàn

1. Kiểm tra thống nhất branch và commit, lưu baseline OpenAPI.
2. Frontend adapter hiểu cả hai định dạng, backend mới giữ alias cũ; deploy có thể lệch thời điểm trong giai đoạn tương thích.
3. Kiểm tra login/refresh/logout, CRUD, validation và pagination bằng E2E và smoke test.
4. Chỉ xóa aliases khi chắc chắn phiên bản cũ và client cache không còn phụ thuộc hoặc dùng version mới; thông báo breaking change.
5. Nếu có lỗi, revert commit phối hợp hoặc rollback về phiên bản trước; kiểm tra lại Auth/Product, không chạy rollback DB vì việc này không tạo migration.

Lịch sử refactor nền tảng: [commit 2fa140a](https://github.com/henruysun2511/machvan/commit/2fa140ad1f44e7ecaa6c80a4c0734fd06f6d5240). RBAC/Audit cần kế hoạch schema riêng; không bao gồm trong API migration này.
