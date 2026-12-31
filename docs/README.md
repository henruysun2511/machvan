# Tài liệu kỹ thuật Mạch Văn

Đây là bộ tài liệu kỹ thuật chính thức theo mã nguồn hiện tại của `machvan_be` và `machvan_fe`. Đọc theo thứ tự: chạy local → kiến trúc → quy chuẩn → hướng dẫn module/feature → kiểm thử.

## Kiến trúc

| Tài liệu | Nội dung |
|---|---|
| [Backend Architecture](architecture/backend-architecture.md) | Luồng request, module, common, config, hạ tầng |
| [Frontend Architecture](architecture/frontend-architecture.md) | Route, feature, state, API client, authentication |

## Quy chuẩn dùng chung

| Tài liệu | Nội dung |
|---|---|
| [API Convention](standards/api-convention.md) | HTTP, response, pagination, validation, Swagger |
| [Error Codes](standards/error-codes.md) | Danh mục mã lỗi thực tế |
| [Coding Convention](standards/coding-convention.md) | Đặt tên, tổ chức code, trách nhiệm các tầng |
| [Database Convention](standards/database-convention.md) | Entity, migration, transaction, soft delete, row_version |
| [Security Convention](standards/security-convention.md) | Xác thực, phân quyền, bí mật, logging |
| [Configuration Convention](standards/configuration-convention.md) | Biến môi trường, phân tầng config, yêu cầu validation |

## Hướng dẫn triển khai

| Tài liệu | Nội dung |
|---|---|
| [Backend Module Guide](guides/backend-module-guide.md) | Tạo module theo Products |
| [Frontend Feature Guide](guides/frontend-feature-guide.md) | Tạo feature kết nối API |
| [Testing Guide](guides/testing-guide.md) | Unit, E2E, contract, CI |
| [Local Development Guide](guides/local-development-guide.md) | Cài đặt, cấu hình, chạy, kiểm tra |
| [API Migration Guide](guides/api-migration-guide.md) | Tương thích API cũ/mới và rollback |

## Nguồn tham chiếu và phạm vi

- [Backend README](../machvan_be/README.md), [Frontend README](../machvan_fe/README.md).
- Tài liệu đặc tả nghiệp vụ nằm tại [machvan_docs](../machvan_docs/); SRS, FDD, BPMN vẫn xác định nghiệp vụ và tiêu chí nghiệm thu, không bị thay thế bởi tài liệu này.
- Các hướng dẫn Word cũ trong `machvan_docs/` là tài liệu tham khảo trước refactor. Ưu tiên các quy chuẩn Markdown tại đây khi có khác biệt về response, phân trang, config và kiến trúc. Bản hướng dẫn frontend Markdown cũ đã được cập nhật phần gọi API.
- Hiện đã có Auth, Users (nội bộ), Products mẫu, Health. Vai trò/quyền chi tiết, Audit Log, OCR, Kafka, Redis, Elasticsearch, MinIO và các phân hệ nghiệp vụ lưu trữ chưa được triển khai trong nền tảng này.
- Khi đổi contract hoặc cấu hình, cập nhật cả code, test, Swagger và tài liệu tương ứng trong cùng pull request.
