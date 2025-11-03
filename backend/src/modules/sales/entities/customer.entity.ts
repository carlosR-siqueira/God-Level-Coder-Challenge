// src/modules/sales/entities/customer.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('customers')
export class Customer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'customer_name', type: 'varchar', length: 100, nullable: true })
  customerName: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  email: string | null;

  @Column({ name: 'phone_number', type: 'varchar', length: 50, nullable: true })
  phoneNumber: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  cpf: string | null;

  @Column({ name: 'birth_date', type: 'date', nullable: true })
  birthDate: Date | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  gender: string | null;

  @Column({ name: 'store_id', type: 'int', nullable: true })
  storeId: number | null;

  @Column({ name: 'sub_brand_id', type: 'int', nullable: true })
  subBrandId: number | null;

  @Column({ name: 'registration_origin', type: 'varchar', length: 20, nullable: true })
  registrationOrigin: string | null;

  @Column({ name: 'agree_terms', type: 'boolean', default: false })
  agreeTerms: boolean;

  @Column({ name: 'receive_promotions_email', type: 'boolean', default: false })
  receivePromotionsEmail: boolean;

  @Column({ name: 'receive_promotions_sms', type: 'boolean', default: false })
  receivePromotionsSms: boolean;

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}


