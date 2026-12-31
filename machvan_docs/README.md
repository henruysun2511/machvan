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
| [Design System](standards/design-system.md) | UI tokens, layout, trạng thái, accessibility |
| [Database Convention](standards/database-convention.md) | Entity, migration, transaction, soft delete, row_version |
| [Security Convention](standards/security-convention.md) | Xác thực, phân quyền, bí mật, logging |
| [Configuration Convention](standards/configuration-convention.md) | Biến môi trường, phân tầng config, yêu cầu validation |

## Hướng dẫn triển khai

| Tài liệu | Nội dung |
|---|---|
| [Backend Module Guide](guides/backend-module-guide.md) | Tạo module theo Products |
| [Frontend Feature Guide](guides/frontend-feature-guide.md) | Tạo feature kết nối API |
| [UI Component Guide](guides/ui-component-guide.md) | Component dùng chung và ví dụ triển khai |
| [Testing Guide](guides/testing-guide.md) | Unit, E2E, contract, CI |
| [Local Development Guide](guides/local-development-guide.md) | Cài đặt, cấu hình, chạy, kiểm tra |
| [API Migration Guide](guides/api-migration-guide.md) | Tương thích API cũ/mới và rollback |

## Shared core sau refactor

- [Authentication flow](architecture/authentication-flow.md)
- [Authorization và audit](standards/authorization-audit.md)
- [Triển khai RBAC động và rollback](guides/rbac-migration-guide.md)
- [Frontend session, errors, UI](standards/frontend-shared-core.md)
- [Triển khai và kiểm thử hồi quy](guides/shared-core-migration.md)

## Nguồn tham chiếu và phạm vi

- [Backend README](../machvan_be/README.md), [Frontend README](../machvan_fe/README.md).
- SRS, FDD, BPMN trong tài liệu dự án vẫn xác định nghiệp vụ và tiêu chí nghiệm thu; không bị thay thế bởi quy chuẩn kỹ thuật này.
- Hai hướng dẫn Word trong `machvan_docs/` đã cập nhật phần response, configuration và Authorization; các ví dụ nghiệp vụ trước refactor vẫn mang tính minh họa. Ưu tiên các quy chuẩn Markdown tại đây khi có khác biệt về response, phân trang, config và kiến trúc. Ưu tiên [Frontend Feature Guide](guides/frontend-feature-guide.md) khi kết nối API.
- Hiện đã có Auth, Users (nội bộ), Products mẫu, Health. Đã có RBAC động nhiều vai trò, 5 vai trò seed, giao diện quản trị vai trò/quyền/tài khoản và audit giao dịch CRUD/RBAC. Quyền chi tiết theo phân hệ, giao diện audit và OCR, Kafka, Redis, Elasticsearch, MinIO vẫn triển khai theo nghiệp vụ.
- Khi đổi contract hoặc cấu hình, cập nhật cả code, test, Swagger và tài liệu tương ứng trong cùng pull request.
