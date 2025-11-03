// src/modules/sales/entities/store.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('stores')
export class Store {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'brand_id', type: 'int', nullable: true })
  brandId: number | null;

  @Column({ name: 'sub_brand_id', type: 'int', nullable: true })
  subBrandId: number | null;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  city: string | null;

  @Column({ type: 'varchar', length: 2, nullable: true })
  state: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  district: string | null;

  @Column({ name: 'address_street', type: 'varchar', length: 200, nullable: true })
  addressStreet: string | null;

  @Column({ name: 'address_number', type: 'int', nullable: true })
  addressNumber: number | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  zipcode: string | null;

  @Column({ type: 'decimal', precision: 9, scale: 6, nullable: true })
  latitude: number | null;

  @Column({ type: 'decimal', precision: 9, scale: 6, nullable: true })
  longitude: number | null;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @Column({ name: 'is_own', type: 'boolean', default: false })
  isOwn: boolean;

  @Column({ name: 'is_holding', type: 'boolean', default: false })
  isHolding: boolean;

  @Column({ name: 'creation_date', type: 'date', nullable: true })
  creationDate: Date | null;

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}


