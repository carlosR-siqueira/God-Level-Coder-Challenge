import { Repository } from 'typeorm';
import { Sale } from '../../sales/entities/sale.entity';
import { DashboardStatsDto } from '../dto/dashboard-stats.dto';
import { SalesReportService } from '../../sales/reports/services/sales-report.service';
type DashboardFilters = {
    dateRange?: {
        from?: string;
        to?: string;
    };
    channel?: number;
    status?: string;
    customerName?: string;
};
export declare class DashboardService {
    private salesRepository;
    private salesReportService;
    constructor(salesRepository: Repository<Sale>, salesReportService: SalesReportService);
    getDashboardStats(filters?: DashboardFilters): Promise<DashboardStatsDto>;
    private getSalesSummary;
    private getUniqueCustomersCount;
    private getSalesByChannel;
    private getSalesByStatus;
    private getRecentSales;
    private getSalesTrendBetween;
    private calculateConversionRate;
    private formatSalesByChannel;
    private formatSalesByStatus;
    private formatRecentSales;
    private formatSalesTrend;
    private getEmptyDashboardStats;
}
export {};
