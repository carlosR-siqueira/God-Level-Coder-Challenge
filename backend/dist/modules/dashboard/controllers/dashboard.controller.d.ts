import { DashboardService } from '../services/dashboard.service';
import { DashboardFilterDto } from '../dto/dashboard-filter.dto';
import { DashboardStatsDto } from '../dto/dashboard-stats.dto';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getDashboard(query: DashboardFilterDto): Promise<DashboardStatsDto>;
    getSalesSummary(filter: DashboardFilterDto): Promise<DashboardStatsDto>;
    getTopProducts(filter: DashboardFilterDto): Promise<DashboardStatsDto>;
    getSalesTrends(filter: DashboardFilterDto): Promise<DashboardStatsDto>;
    getCustomerMetrics(filter: DashboardFilterDto): Promise<DashboardStatsDto>;
}
