import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Category } from './category.entity';
import { SaleItem } from '../../sales/entities/sale-item.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'category_id' })
  categoryId: number;

  @Column({ name: 'brand_id' })
  brandId: number;

  @Column({ name: 'sub_brand_id', nullable: true })
  subBrandId: number;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'internal_code', nullable: true })
  internalCode: string;

  @Column({ name: 'bar_code', nullable: true })
  barCode: string;

  @Column({ name: 'sale_price', type: 'decimal', precision: 10, scale: 2 })
  salePrice: number;

  @Column({ name: 'cost_price', type: 'decimal', precision: 10, scale: 2, nullable: true })
  costPrice: number;

  @Column({ name: 'stock_quantity', type: 'decimal', precision: 10, scale: 3, default: 0 })
  stockQuantity: number;

  @Column({ name: 'min_stock', type: 'decimal', precision: 10, scale: 3, default: 0 })
  minStock: number;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @Column({ name: 'has_stock_control', default: true })
  hasStockControl: boolean;

  @Column({ name: 'is_combo', default: false })
  isCombo: boolean;

  @Column({ name: 'image_url', nullable: true })
  imageUrl: string;

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  // Relacionamentos
  @ManyToOne(() => Category, category => category.products)
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @OneToMany(() => SaleItem, saleItem => saleItem.product)
  saleItems: SaleItem[];
}
