export declare class DashboardStatsDto {
    totalSales: number;
    totalRevenue: number;
    averageTicket: number;
    totalCustomers: number;
    conversionRate: number;
    salesByChannel: Record<string, number>;
    salesByStatus: Record<string, number>;
    recentSales: any[];
    salesTrend: Array<{
        date: string;
        value: number;
    }>;
    salesByDay: Array<{
        date: string;
        value: number;
    }>;
}
