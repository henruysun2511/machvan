import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ProductRepository } from './repositories/product.repository';
import { ProductsService } from './services/products.service';
import { ProductsController } from './controllers/products.controller';
import { ProductMapper } from './mapper/product.mapper';

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [ProductRepository, ProductsService, ProductMapper],
  exports: [ProductsService],
})
export class ProductsModule {}
