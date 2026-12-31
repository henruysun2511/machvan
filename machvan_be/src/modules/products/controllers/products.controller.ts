import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  BadRequestException,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiTags,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';
import { Permission } from '../../../common/authorization/authorization';
import { RequirePermissions } from '../../../common/decorators/authorization.decorator';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { ErrorResponseDto } from '../../../common/response/error-response.dto';
import { ResponseMessage } from '../../../common/decorators/response-message.decorator';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { CreateProductDto } from '../dto/request/create-product.dto';
import { UpdateProductDto } from '../dto/request/update-product.dto';
import { DeleteProductDto } from '../dto/request/delete-product.dto';
import { ProductQueryDto } from '../dto/request/product-query.dto';
import { ProductResponseDto } from '../dto/response/product-response.dto';
import { ProductListDto } from '../dto/response/product-list.dto';
import { ProductsService } from '../services/products.service';

@ApiTags('Products')
@ApiUnauthorizedResponse({ type: ErrorResponseDto })
@ApiBadRequestResponse({ type: ErrorResponseDto })
@ApiForbiddenResponse({ type: ErrorResponseDto })
@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  @RequirePermissions(Permission.PRODUCT_READ)
  @ResponseMessage('Lấy danh sách sản phẩm thành công')
  @SwaggerDoc({
    summary: 'Danh sách sản phẩm với bộ lọc, sắp xếp và phân trang',
    responseType: ProductListDto,
    bearerAuth: true,
  })
  async list(@CurrentUser('id') userId: string, @Query() query: ProductQueryDto) {
    return this.products.findAll(userId, query);
  }

  @Get(':id')
  @RequirePermissions(Permission.PRODUCT_READ)
  @ResponseMessage('Lấy sản phẩm thành công')
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  @SwaggerDoc({
    summary: 'Chi tiết sản phẩm thuộc tài khoản hiện tại',
    responseType: ProductResponseDto,
    bearerAuth: true,
  })
  async detail(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException({
            code: 'VALIDATION_ERROR',
            message: 'Dữ liệu đầu vào không hợp lệ',
            field_errors: { id: ['Định dạng mã UUID không hợp lệ'] },
          }),
      }),
    )
    id: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.products.findOne(id, userId);
  }

  @Post()
  @RequirePermissions(Permission.PRODUCT_WRITE)
  @ResponseMessage('Tạo sản phẩm thành công')
  @ApiConflictResponse({ type: ErrorResponseDto })
  @ApiUnprocessableEntityResponse({ type: ErrorResponseDto })
  @HttpCode(HttpStatus.CREATED)
  @SwaggerDoc({
    summary: 'Tạo sản phẩm',
    bodyType: CreateProductDto,
    responseType: ProductResponseDto,
    status: 201,
    bearerAuth: true,
  })
  async create(@CurrentUser('id') userId: string, @Body() dto: CreateProductDto) {
    return this.products.create(userId, dto);
  }

  @Patch(':id')
  @RequirePermissions(Permission.PRODUCT_WRITE)
  @ResponseMessage('Cập nhật sản phẩm thành công')
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  @ApiConflictResponse({ type: ErrorResponseDto })
  @ApiUnprocessableEntityResponse({ type: ErrorResponseDto })
  @SwaggerDoc({
    summary: 'Cập nhật một phần sản phẩm với kiểm tra phiên bản',
    bodyType: UpdateProductDto,
    responseType: ProductResponseDto,
    bearerAuth: true,
  })
  async update(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException({
            code: 'VALIDATION_ERROR',
            message: 'Dữ liệu đầu vào không hợp lệ',
            field_errors: { id: ['Định dạng mã UUID không hợp lệ'] },
          }),
      }),
    )
    id: string,
    @CurrentUser('id') userId: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.products.update(id, userId, dto);
  }

  @Delete(':id')
  @RequirePermissions(Permission.PRODUCT_WRITE)
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  @ApiConflictResponse({ type: ErrorResponseDto })
  @HttpCode(HttpStatus.NO_CONTENT)
  @SwaggerDoc({
    summary: 'Xóa mềm sản phẩm với kiểm tra phiên bản',
    description:
      'Truyền phiên bản hiện tại bằng query row_version. Sản phẩm đã xóa không xuất hiện trong API danh sách hoặc chi tiết.',
    status: 204,
    bearerAuth: true,
  })
  remove(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () =>
          new BadRequestException({
            code: 'VALIDATION_ERROR',
            message: 'Dữ liệu đầu vào không hợp lệ',
            field_errors: { id: ['Định dạng mã UUID không hợp lệ'] },
          }),
      }),
    )
    id: string,
    @CurrentUser('id') userId: string,
    @Query() query: DeleteProductDto,
  ): Promise<void> {
    return this.products.remove(id, userId, query.row_version);
  }
}
