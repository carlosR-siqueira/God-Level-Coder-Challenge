import { Product } from '../entities/product.entity';
export declare class Category {
    id: number;
    brandId: number;
    name: string;
    type: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    products: Product[];
}
