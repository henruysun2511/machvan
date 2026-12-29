import { Injectable } from '@nestjs/common';
import { Product } from '../entities/product.entity';
import { ProductResponseDto } from '../dto/response/product-response.dto';
import { ProductListDto } from '../dto/response/product-list.dto';
import { PaginatedResponse } from '../../../common/response/paginated-response';

@Injectable()
export class ProductMapper {
  toResponse(product: Product): ProductResponseDto {
    return {
      id: product.id,
      sku: product.sku,
      name: product.name,
      description: product.description,
      category: product.category,
      price_vnd: product.price_vnd,
      stock: product.stock,
      status: product.status,
      is_featured: product.is_featured,
      row_version: product.row_version,
      created_at: product.created_at,
      updated_at: product.updated_at,
    };
  }

  toList(
    products: Product[],
    total: number,
    page: number,
    pageSize: number,
  ): ProductListDto {
    const totalPages = Math.ceil(total / pageSize);
    return {
      ...PaginatedResponse.of(
        products.map((product) => this.toResponse(product)),
        total,
        page,
        pageSize,
      ),
      total_pages: totalPages,
      has_next: page < totalPages,
      has_previous: page > 1 && total > 0,
    };
  }
}
