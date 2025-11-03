export declare class DashboardStatsResponseDto {
    totalSales: number;
    totalOrders: number;
    averageOrderValue: number;
    topProducts: Array<{
        id: number;
        name: string;
        quantity: number;
        revenue: number;
    }>;
    salesByChannel: Array<{
        channel: string;
        total: number;
    }>;
    ordersByStatus: Array<{
        status: string;
        count: number;
    }>;
}
