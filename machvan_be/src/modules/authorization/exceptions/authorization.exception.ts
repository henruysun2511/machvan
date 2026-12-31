import { HttpStatus } from '@nestjs/common';
import { AppError } from '../../../common/errors/app.error';
import { RBAC_ERROR_CODE } from '../constants/authorization.constant';
export class RoleNotFoundException extends AppError {
  constructor() {
    super({
      code: RBAC_ERROR_CODE.ROLE_NOT_FOUND,
      message: 'Vai trò không tồn tại',
      statusCode: HttpStatus.NOT_FOUND,
    });
  }
}
export class RbacUserNotFoundException extends AppError {
  constructor() {
    super({
      code: RBAC_ERROR_CODE.USER_NOT_FOUND,
      message: 'Tài khoản không tồn tại',
      statusCode: HttpStatus.NOT_FOUND,
    });
  }
}
export class RbacVersionConflictException extends AppError {
  constructor(resource: 'Vai trò' | 'Tài khoản') {
    super({
      code: RBAC_ERROR_CODE.VERSION_CONFLICT,
      message: resource + ' đã thay đổi, vui lòng tải lại',
      statusCode: HttpStatus.CONFLICT,
    });
  }
}
export class ProtectedRoleException extends AppError {
  constructor(message: string) {
    super({ code: RBAC_ERROR_CODE.PROTECTED_ROLE, message, statusCode: HttpStatus.CONFLICT });
  }
}
export class InvalidRbacReferenceException extends AppError {
  constructor(message: string) {
    super({ code: RBAC_ERROR_CODE.INVALID_REFERENCE, message, statusCode: HttpStatus.BAD_REQUEST });
  }
}
export class LastManagerException extends AppError {
  constructor() {
    super({
      code: RBAC_ERROR_CODE.LAST_MANAGER,
      message: 'Không thể loại bỏ tài khoản quản trị quyền cuối cùng',
      statusCode: HttpStatus.CONFLICT,
    });
  }
}
