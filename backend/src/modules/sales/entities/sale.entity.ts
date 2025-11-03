// src/modules/sales/entities/sale.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Channel } from './channel.entity';
import { Customer } from '../../customers/entities/customer.entity';
import { Store } from './store.entity';
import { SaleItem } from './sale-item.entity';

@Entity('sales')
export class Sale {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'store_id' })
  storeId: number;

  @ManyToOne(() => Store)
  @JoinColumn({ name: 'store_id' })
  store: Store;

  @Column({ name: 'sub_brand_id', nullable: true })
  subBrandId: number;

  @Column({ name: 'customer_id', nullable: true })
  customerId: number;

  @ManyToOne(() => Customer)
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column({ name: 'channel_id' })
  channelId: number;

  @ManyToOne(() => Channel)
  @JoinColumn({ name: 'channel_id' })
  channel: Channel;

  @Column({ name: 'cod_sale1', nullable: true })
  codSale1: string;

  @Column({ name: 'cod_sale2', nullable: true })
  codSale2: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'customer_name', nullable: true })
  customerName: string;

  @Column({ name: 'sale_status_desc', nullable: true })
  saleStatusDesc: string;

  @Column({ name: 'total_amount_items', type: 'decimal', precision: 10, scale: 2 })
  totalAmountItems: number;

  @Column({ name: 'total_discount', type: 'decimal', precision: 10, scale: 2, default: 0 })
  totalDiscount: number;

  @Column({ name: 'total_increase', type: 'decimal', precision: 10, scale: 2, default: 0 })
  totalIncrease: number;

  @Column({ name: 'delivery_fee', type: 'decimal', precision: 10, scale: 2, default: 0 })
  deliveryFee: number;

  @Column({ name: 'service_tax_fee', type: 'decimal', precision: 10, scale: 2, default: 0 })
  serviceTaxFee: number;

  @Column({ name: 'total_amount', type: 'decimal', precision: 10, scale: 2 })
  totalAmount: number;

  @Column({ name: 'value_paid', type: 'decimal', precision: 10, scale: 2 })
  valuePaid: number;

  @Column({ name: 'production_seconds', nullable: true })
  productionSeconds: number;

  @Column({ name: 'delivery_seconds', nullable: true })
  deliverySeconds: number;

  @Column({ name: 'people_quantity', nullable: true })
  peopleQuantity: number;

  @Column({ name: 'discount_reason', nullable: true })
  discountReason: string;

  @Column({ name: 'increase_reason', nullable: true })
  increaseReason: string;

  @Column({ nullable: true })
  origin: string;

  @OneToMany(() => SaleItem, item => item.sale, { cascade: true })
  items: SaleItem[];
}