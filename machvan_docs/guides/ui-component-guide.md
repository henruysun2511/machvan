# Hướng dẫn dùng component giao diện

Mẫu triển khai chuẩn là `features/products`; component không trực tiếp gọi API. Cấu trúc tính năng lưu tại feature; giao diện dùng chung chỉ nhận props và callback.

| Thư mục | Component | Cách dùng |
|---|---|---|
| components/ui | Button, Input, Select, Textarea, FormField | form React Hook Form/Zod; Button variants primary/secondary/outline/danger/ghost, sizes sm/md/icon |
| components/ui | Checkbox, Radio, Switch, SegmentedControl, MultiSelect | control native/controlled; label luôn rõ ràng; giá trị do caller quản lý |
| components/ui | Dialog, Drawer | title, open, onClose; dismissDisabled trong mutation; Drawer dùng cùng modal |
| components/ui | Table, TableHeader, TableBody, TableRow, TableHead, TableCell | compound component; wrapper cuộn ngang |
| components/ui | Badge, Card, FolderCard | tone semantic; FolderCard nhận href, title, description, icon |
| components/ui | Alert, Progress, Skeleton, FileDropzone | Alert thông báo; Progress nhận 0–100; FileDropzone chỉ chọn file, caller phải validate loại/kích thước và upload thật |
| components/ui | Tabs, Accordion, Stepper, Timeline | trạng thái controlled khi cần; timeline nhận dữ liệu từ feature |
| components/common | PageHeader, Pagination, ConfirmDialog | header, trang, xác nhận xóa dùng chung |
| components/common | LoadingState, EmptyState, ErrorState, StatePanel, SpecialPage | truyền message; EmptyState filtered nếu lọc; ErrorState onRetry trỏ refetch |
| components/layout | AppShell, Brand, AdminHeader, AdminSearch, AdminSidebar, AdminBreadcrumb, AdminSubmenu | shell/admin menu và tìm chức năng được phép |

```tsx
import { EmptyState, ErrorState, LoadingState } from '@/components/common';
import { Button, FormField, Input } from '@/components/ui';

// Trong FeatureView, query / mutation vẫn thuộc hooks của feature.
if (query.isPending) return <LoadingState />;
if (query.isError) return <ErrorState onRetry={() => void query.refetch()} />;
if (!query.data?.items.length) return <EmptyState filtered={Boolean(searchInput)} />;
```

Với form: đặt Input dưới FormField, truyền error của React Hook Form; gọi lỗi API qua applyFormApiError. Với tạo/sửa/xóa: Button + Dialog chỉ xuất hiện khi Can/usePermission cho phép, backend vẫn kiểm tra quyền. Không copy HTML/JS demo hoặc custom CSS cả trang vào từng feature.

Kiểm tra: npm run format:check, npm run lint, npm run typecheck, npm test, npm run build; browser smoke với backend/DB riêng. Kiểm thử tại 360px, 768px, 1440px, thao tác form, bàn phím, 403/404, menu theo DB. Không tạo route lỗi cố ý trên production.
