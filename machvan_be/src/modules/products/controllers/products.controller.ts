import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBadRequestResponse, ApiConflictResponse, ApiNotFoundResponse, ApiTags, ApiUnauthorizedResponse, ApiUnprocessableEntityResponse } from '@nestjs/swagger';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { ErrorResponseDto } from '../../../common/response/error-response.dto';
import { ApiResponse } from '../../../common/response/api-response';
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
@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  @SwaggerDoc({
    summary: 'Danh sách sản phẩm với bộ lọc, sắp xếp và phân trang',
    responseType: ProductListDto,
    bearerAuth: true,
  })
  async list(
    @CurrentUser('id') userId: string,
    @Query() query: ProductQueryDto,
  ) {
    return ApiResponse.success(
      await this.products.findAll(userId, query),
      'Lấy danh sách sản phẩm thành công',
    );
  }

  @Get(':id')
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  @SwaggerDoc({
    summary: 'Chi tiết sản phẩm thuộc tài khoản hiện tại',
    responseType: ProductResponseDto,
    bearerAuth: true,
  })
  async detail(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser('id') userId: string,
  ) {
    return ApiResponse.success(
      await this.products.findOne(id, userId),
      'Lấy sản phẩm thành công',
    );
  }

  @Post()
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
  async create(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateProductDto,
  ) {
    return ApiResponse.created(
      await this.products.create(userId, dto),
      'Tạo sản phẩm thành công',
    );
  }

  @Patch(':id')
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
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser('id') userId: string,
    @Body() dto: UpdateProductDto,
  ) {
    return ApiResponse.success(
      await this.products.update(id, userId, dto),
      'Cập nhật sản phẩm thành công',
    );
  }

  @Delete(':id')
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
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser('id') userId: string,
    @Query() query: DeleteProductDto,
  ): Promise<void> {
    return this.products.remove(id, userId, query.row_version);
  }
}
