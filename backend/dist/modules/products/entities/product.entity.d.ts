import { Category } from './category.entity';
import { SaleItem } from '../../sales/entities/sale-item.entity';
export declare class Product {
    id: number;
    categoryId: number;
    brandId: number;
    subBrandId: number;
    name: string;
    description: string;
    internalCode: string;
    barCode: string;
    salePrice: number;
    costPrice: number;
    stockQuantity: number;
    minStock: number;
    isActive: boolean;
    hasStockControl: boolean;
    isCombo: boolean;
    imageUrl: string;
    createdAt: Date;
    updatedAt: Date;
    category: Category;
    saleItems: SaleItem[];
}
