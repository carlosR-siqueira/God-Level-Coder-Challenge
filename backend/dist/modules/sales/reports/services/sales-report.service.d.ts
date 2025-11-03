import { Repository } from 'typeorm';
import { Sale } from '../../../sales/entities/sale.entity';
export interface SalesByStatus {
    status: string;
    count: string;
    total: string;
}
export interface SalesByChannel {
    channelId: number;
    count: string;
    total: string;
}
export declare class SalesReportService {
    private salesRepository;
    constructor(salesRepository: Repository<Sale>);
    listRecentSales(limit?: number): Promise<Sale[]>;
    getSalesByPeriod(startDate: Date, endDate: Date): Promise<Sale[]>;
    getSalesSummaryByStatus(): Promise<SalesByStatus[]>;
    getSalesByChannel(): Promise<SalesByChannel[]>;
    comparePeriods(params: {
        current: {
            startDate: Date;
            endDate: Date;
        };
        previous: {
            startDate: Date;
            endDate: Date;
        };
    }): Promise<{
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
    private summaryBetween;
    private trendBetween;
}
