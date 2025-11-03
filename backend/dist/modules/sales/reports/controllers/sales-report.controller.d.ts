import { SalesByStatus, SalesByChannel } from '../services/sales-report.service';
import { SalesReportService } from '../services/sales-report.service';
export declare class SalesReportController {
    private readonly salesReportService;
    constructor(salesReportService: SalesReportService);
    getSalesByPeriod(startDate: Date, endDate: Date): Promise<import("../../entities/sale.entity").Sale[]>;
    comparePeriods(startDate: Date, endDate: Date): Promise<{
        current: {
            count: number;
            total: number;
        };
        previous: {
            count: number;
            total: number;
        };
        deltas: {
            count: {
                abs: number;
                pct: number;
            };
            total: {
                abs: number;
                pct: number;
            };
        };
        trend: {
            date: string;
            count: number;
            total: number;
        }[];
    }>;
    getSalesSummaryByStatus(): Promise<SalesByStatus[]>;
    getSalesByChannel(): Promise<SalesByChannel[]>;
}
