export declare class SalesSummaryResponseDto {
    totalSales: number;
    totalOrders: number;
    averageOrderValue: number;
    salesByChannel: {
        [key: string]: number;
    };
}
export declare class TopProductResponseDto {
    id: number;
    name: string;
    quantity: number;
    revenue: number;
}
export declare class SalesTrendsResponseDto {
    trends: Array<{
        date: string;
        value: number;
    }>;
}
export declare class CustomerMetricsResponseDto {
    totalCustomers: number;
    newCustomers: number;
    returningCustomers: number;
    averageOrdersPerCustomer: number;
}
