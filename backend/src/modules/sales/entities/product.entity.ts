// src/modules/products/entities/product.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column ()
    name: string;

    @Column ('text', { nullable: true })
    description: string;

    @Column ('decimal', { precision: 10, scale: 2 })
    price: number;

    @Column ({ name: 'category_id' })
    categoryId: number;

    @Column ({default: true })
    active: boolean;
    

    @Column ({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;
}