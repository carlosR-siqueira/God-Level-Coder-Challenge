import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from '../modules/products/entities/product.entity';
import { Category } from '../modules/products/entities/category.entity';
import { Sale } from '../modules/sales/entities/sale.entity';
import { SaleItem } from '../modules/sales/entities/sale-item.entity';
import { Channel } from '../modules/sales/entities/channel.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Product,
      Category,
      Sale,
      SaleItem,
      Channel
    ]),
  ],
  exports: [
    TypeOrmModule,
  ],
})
export class SharedModule {}
