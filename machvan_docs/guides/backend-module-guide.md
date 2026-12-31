# Hướng dẫn triển khai module Backend

Mẫu tham chiếu: [modules/products](../../machvan_be/src/modules/products/). Module RBAC áp dụng cùng convention về controller, DTO request/response, entity, mapper, repository, service, constants và exceptions. Trước khi code, xác định FR/UC, actor, quy tắc/ngoại lệ, permission/phạm vi, dữ liệu, AC và test từ SRS/FDD. Sản phẩm là CRUD mẫu; không tái sử dụng owner rule cho mọi hồ sơ một cách máy móc.

## 1. Cấu trúc feature

```text
modules/<feature>/
├── constants/
├── controllers/<feature>.controller.ts
├── dto/request/{create,update,query,...}.dto.ts
├── dto/response/{detail,list,...}.dto.ts
├── entities/<feature>.entity.ts
├── exceptions/<feature>.exception.ts
├── mapper/<feature>.mapper.ts
├── repositories/<feature>.repository.ts
├── services/<feature>.service.ts
└── <feature>.module.ts
```

Chỉ tạo các thư mục thực sự dùng. Module đăng ký TypeOrmModule.forFeature, controller/provider; chỉ export service cần dùng bởi module khác.

## 2. Trình tự triển khai

1. **Data:** tạo entity theo [DB convention](../standards/database-convention.md), chọn BaseEntity/VersionedBaseEntity khi thích hợp, tạo migration có constraint/index. Đăng ký entity và migration ở infrastructure/database/options.ts. Chưa chạy production migration tự động.
2. **Request DTO:** khai báo class-validator, ApiProperty, transform rõ ràng; kế thừa BaseQueryDto khi cần search/page/sort. Whitelist các sort field.
3. **Response DTO:** chỉ khai báo trường được phép xuất. Danh sách dùng PaginatedResponse và khai báo items type cụ thể để Swagger nhận schema.
4. **Repository:** ORM query, điều kiện phạm vi truy cập, soft-delete và version ở câu lệnh ghi khi cần. Dùng cùng manager khi có transaction.
5. **Mapper:** chuyển entity thành response DTO; không đưa token/hash hoặc trường nội bộ ra ngoài.
6. **Service:** kiểm tra nghiệp vụ/quyền, gọi repository, transaction cho luồng nhiều bước. Ném AppError có code riêng, không trả HTTP response.
7. **Controller:** route, SwaggerDoc, CurrentUser, ResponseMessage; trả dữ liệu trực tiếp để Interceptor bọc. Global JWT bảo vệ mặc định, Public chỉ với API thật sự công khai.
8. **Module:** đăng ký provider/controller, import vào AppModule. Hạ tầng mới phải đọc config chuyên biệt.
9. **Test và docs:** unit DTO/service; E2E qua HTTP/DB thật cho quyền, lỗi và concurrency; cập nhật Swagger/API contract và FE.

## 3. Ví dụ từ Products

```ts
@Get(':id')
@ResponseMessage('Lấy sản phẩm thành công')
@SwaggerDoc({
  summary: 'Chi tiết sản phẩm',
  responseType: ProductResponseDto,
  bearerAuth: true,
  errors: [400, 401, 404],
})
async detail(
  @Param('id', ParseUUIDPipe) id: string,
  @CurrentUser('id') userId: string,
) {
  return this.products.findOne(id, userId);
}
```

Không dùng ApiResponse.success trong controller mới. POST trả status 201, DELETE 204 sử dụng HttpCode và không trả body. AuthController là ngoại lệ hợp lệ sử dụng Express passthrough để set/clear refresh cookie.

```ts
// Mapper/Service của module mới: items đã được map thành DTO
return PaginatedResponse.of(items, total, query.page, query.page_size);
```

Product còn alias phân trang v1 deprecated chỉ vì tương thích cũ, không sao chép alias vào module mới.

## 4. Error và config

Khai báo module constants cho error code. Ví dụ lỗi not found của Products ném ProductNotFoundException extends AppError, filter trả 404. Kiểm tra ownership tại server/repository, không tin user_id của request. Với tài liệu mật, xây dựng permission và scope riêng theo yêu cầu. Hạ tầng dùng databaseConfig, authConfig, v.v.; thêm config mới theo [Configuration](../standards/configuration-convention.md).

## 5. Checklist trước merge

- [ ] Route/method/status/message/DTO được Swagger mô tả.
- [ ] Validation, mapper, pagination và error code đúng common.
- [ ] Entity/migration đã kiểm tra trên DB test; có rollback phù hợp.
- [ ] Chặn truy cập tài nguyên ngoài phạm vi, xử lý concurrency khi cần.
- [ ] Không đọc env trực tiếp, không ghi secret hoặc dữ liệu mật ra log.
- [ ] Unit/E2E/typecheck/build pass; frontend và docs đồng bộ.

Mọi endpoint phải khai báo @RequirePermissions(Permission.X), @AuthenticatedOnly() hoặc @Public(). Mã permission mới phải có migration catalog; grant đầu tiên qua migration dữ liệu đã được duyệt, tiếp theo phân phối qua API RBAC, không hardcode role. [Quy chuẩn RBAC](../standards/authorization-audit.md).
