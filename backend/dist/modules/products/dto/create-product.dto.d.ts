export declare class CreateProductDto {
    categoryId: number;
    brandId: number;
    subBrandId?: number;
    name: string;
    description?: string;
    internalCode?: string;
    barCode?: string;
    salePrice: number;
    costPrice?: number;
    stockQuantity?: number;
    minStock?: number;
    isActive?: boolean;
    hasStockControl?: boolean;
    isCombo?: boolean;
}
