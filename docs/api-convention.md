# Mạch Văn — API contract v1

JSON success: `{success:true,statusCode,message,data,timestamp,request_id}`.
JSON error: `{success:false,statusCode,code,message,data:null,timestamp,request_id,field_errors?,details?}`.
Timestamp ISO 8601; HTTP status is authoritative; error codes remain stable. Request ID is generated server-side and returned as `X-Request-ID`. Error details must be safe for users. Never include credentials, SQL, refresh tokens or sensitive document content.

Controllers return DTOs; use `@ResponseMessage('...')` and `@SwaggerDoc()`. The global interceptor wraps success. Exception filters use one error factory. Use `@SkipResponse()` for SSE/custom responses; HTTP 204 and StreamableFile are inherently excluded. Swagger must document binary endpoints separately.

Pagination uses `{items,pagination:{page,page_size,total,total_pages,has_next,has_previous}}` via `PaginatedResponse.of()`. Page defaults to 1, size 20 (max 100), empty total_pages=0. Product v1 alone also emits deprecated flat pagination aliases, computed from the same metadata. Frontend normalizes both shapes; remove aliases only after older deployments and cached clients are retired (or in a future API version).

Routes remain /api/v1; cookie path /api/v1/auth; docs /api/docs (legacy /docs still supported). Health endpoints /api/v1/health/live and /api/v1/health/ready are public, without infrastructure details.

## Architecture
Controllers handle HTTP, services handle business rules, repositories query persistence, mappers project safe DTOs. Common is for cross-cutting concerns, not business rules. Feature exception codes are module-specific; use AppError with correct HTTP status. Use snake_case on DB and business DTOs; preserve existing envelope statusCode for compatibility. TypeScript identifiers camelCase; filename kebab-case.

## Rollout and rollback
Deploy frontend adapter and backend together; either can deploy first. Old frontend reads flat Product pagination aliases; new frontend accepts old server responses. Existing auth, cookie, endpoints, DTO data, row_version, error codes and 204 remain unchanged. No database migrations. Revert the coordinated commit if needed. RBAC and audit logging require independent schema and authorization design; not part of this foundation change.
