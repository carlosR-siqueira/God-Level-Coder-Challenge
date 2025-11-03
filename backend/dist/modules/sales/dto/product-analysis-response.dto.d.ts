export declare class ProductAnalysisItemDto {
    productId: number;
    productName: string;
    categoryId: number;
    categoryName: string;
    quantity: number;
    revenue: number;
    averageTicket: number;
}
export declare class ProductAnalysisResponseDto {
    startDate: Date;
    endDate: Date;
    filters: Record<string, any>;
    products: ProductAnalysisItemDto[];
    summary: {
        totalProducts: number;
        totalQuantity: number;
        totalRevenue: number;
        averageTicket: number;
    };
}
