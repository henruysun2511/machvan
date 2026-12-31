# Quy chuẩn lập trình

## Naming

| Đối tượng | Quy ước | Ví dụ |
|---|---|---|
| File/thư mục | kebab-case | product-list.dto.ts |
| Class, interface, component | PascalCase | ProductService, ProductsView |
| Function, method, biến | camelCase | findById, productId |
| Constant | UPPER_SNAKE_CASE | MAX_PAGE_SIZE |
| Database / business DTO / query | snake_case | row_version, page_size |
| Error code | UPPER_SNAKE_CASE | PRODUCT_NOT_FOUND |
| API resource | kebab-case, danh từ số nhiều | /physical-warehouses |

Giữ statusCode trong envelope hiện tại. Không đổi casing của API hoặc database đã public chỉ để làm đẹp code.

## Backend

- Feature module tách controllers, services, repositories, dto/request, dto/response, mapper, entities, exceptions, constants nếu cần; không tạo thư mục rỗng.
- Controller chỉ điều phối HTTP; service đặt quy tắc nghiệp vụ; repository đặt điều kiện DB; mapper chọn dữ liệu an toàn. Không dùng entity làm response trực tiếp mặc định.
- Code strict TypeScript; hạn chế any và kiểu ép không có kiểm tra. Không nhận owner/role từ body nếu phải lấy từ phiên xác thực. Query chỉ dùng parameter và sort allowlist.
- Sử dụng common DTO, response, validation, AppError; đừng tự tạo envelope riêng.
- Mọi biến môi trường qua config chuyên biệt; không đọc process.env hay gọi helper requiredEnv trong feature. Cấu hình đọc qua config/env.ts.
- Không throw Error cho lỗi nghiệp vụ có thể dự đoán; dùng AppError typed với HTTP status phù hợp.

## Frontend

- Route page không fetch, service không chứa JSX/toast, query hook không chứa UI; component không gọi Axios trực tiếp.
- Query key factory và mutation invalidation phải cùng namespace; truyền AbortSignal cho GET.
- Khai báo type request/response tương ứng BE; Zod hỗ trợ form, backend kiểm tra lại. Không dùng as any để chữa lỗi API contract.
- Sử dụng apiClient, extractErrorMessage, getApiErrorCode, UI/common components. Không duplicate token hoặc base URL.
- Dùng `@/` khi phù hợp repo; tránh circular imports và side effect ngoài feature cần thiết.

## Review/Git

- Dùng Products làm chuẩn; không tạo tầng/thư mục rỗng nếu không có trách nhiệm. Một component công khai có một file, export qua index.ts theo feature.
- Auth không import Authorization; app/providers.tsx là composition root. ESLint kiểm tra ranh giới này và cấm controller import TypeORM hoặc repository trực tiếp.


## Kiểm tra mã nguồn

ESLint flat config dùng chung quy tắc cấm import trùng, debugger và biến không sử dụng; Prettier chuẩn hóa single quote, dấu chấm phẩy, trailing comma, 2 spaces. Chạy npm run lint và npm run format:check trước commit.

### Design system frontend

Dùng semantic token và primitive từ design system; không hardcode bảng màu Tailwind theo từng feature, không duplicate dialog, state, button hoặc status badge. Layout chỉ nhận quyền đã lọc; không gắn tên role để cấp quyền. Xem [Design system](design-system.md).
