# Design system Mạch Văn

Nguồn thiết kế: [machvan_ui](../../machvan_ui/) tại commit `520f83c5`. `MachVan_TrangAdmin.html` xác định shell và submenu; `MachVan_Component.html` xác định primitive và state; `MachVan_Login.html`, `404.html`, `500.html` xác định màn hình đặc biệt. Các mẫu kho vật lý, metadata và trang đặc biệt còn là tham chiếu nghiệp vụ cho feature tương lai.

## Token (Tailwind CSS v4)

| Token | Giá trị | Dùng cho |
|---|---|---|
| primary, primary-dark | #2163c6, #174a96 | thương hiệu, hành động chính, tiêu đề |
| ink, muted | #1b2540, #57627a | văn bản |
| surface, canvas, soft, line | #fff, #f4f6fb, #eef1f8, #dfe5f2 | nền, viền, input, bảng |
| success / success-soft | #065f46 / #d1fae5 | thành công |
| warning / warning-soft | #7a4a0a / #fef3c7 | cảnh báo |
| danger / danger-soft | #b0123b / #ffe4e9 | lỗi, xóa |
| folder-pale / warm / pink | #e8eefc / #fdecc4 / #ffdfe6 | thẻ phân hệ |
| focus | #f5a623 | vòng focus bàn phím |

Khai báo tập trung trong `src/styles/tokens.css`, `typography.css`, `animations.css`, `layout.css`; import từ `app/globals.css`. Dùng class semantic như `bg-primary`, `text-muted`, `border-line`, `rounded-control` (12px), `rounded-panel` (22px), `rounded-shell` (28px). Không đặt bảng màu riêng ở feature. Font Plus Jakarta Sans Variable cho app và Be Vietnam Pro cho trang 404/500; Fontsource được bundle cục bộ, không phụ thuộc Google Fonts lúc chạy. Logo và hình minh họa trích từ mẫu tại `public/brand`, `public/illustrations`; không chạy script nguyên mẫu.

## Layout và điều hướng

- Admin: nền xanh, shell trắng tối đa 1500px, header nhận email thật, ô tìm chức năng được cấp quyền, logout; sidebar xanh bo góc phải trên, breadcrumb, nội dung bên phải. Dưới 760px menu chuyển thành hàng, bảng cuộn trong container. Không tạo thanh cuộn ngang toàn trang.
- `config/navigation.ts` khai báo metadata route thật, quyền yêu cầu, nhóm, biểu tượng và màu. `authorization/useAuthorizedNavigation` lọc theo grants hiện hành. `/admin/system` hiển thị folder card cho các trang vai trò/quyền/tài khoản được phép; nhóm tự ẩn nếu không có quyền con. URL cũ và redirect /admin giữ nguyên. Các route con vẫn có PermissionGuard; không dùng navigation để thay thế bảo vệ API.
- Login hai cột, folder chuyển động theo focus/giá trị input; ẩn/hiện mật khẩu chỉ thay đổi hiển thị, không sửa phiên. Không tạo chức năng quên mật khẩu/ghi nhớ giả.
- `app/not-found.tsx`, `app/error.tsx`, `app/global-error.tsx`, `admin/loading.tsx` kết hợp state dùng chung. 403 thuộc authorization; 500 không hiển thị thông tin lỗi nội bộ.

## Trạng thái và accessibility

Loading = skeleton và status; empty/no results = minh họa khác nhau, không mô phỏng dữ liệu; error = alert + retry nếu query có refetch; disabled giữ semantics native. Modal/drawer dùng native dialog, đóng bằng Escape khi không pending, khôi phục focus. Form có label, aria-invalid và lỗi liên kết aria-describedby. Các control đều có focus visible và tôn trọng prefers-reduced-motion. Dùng status text cùng màu, không chỉ dùng màu.

Không tạo quyền, role, dữ liệu hay API giả để lấp chỗ trống. Các component của kho hồ sơ, metadata, màn hình quét, kho vật lý chỉ triển khai khi có nghiệp vụ và API tương ứng.
