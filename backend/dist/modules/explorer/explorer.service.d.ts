import { Repository } from 'typeorm';
import { Sale } from '../sales/entities/sale.entity';
type AllowedGroupBy = 'channel_id' | 'sale_status_desc' | 'date_day';
type AllowedMetric = 'count' | 'sum_total_amount';
interface ExplorerQueryBody {
    dateRange?: {
        from?: string;
        to?: string;
    };
    filters?: Record<string, string | number | (string | number)[]>;
    groupBy?: AllowedGroupBy[];
    metrics?: AllowedMetric[];
    orderBy?: {
        field: string;
        direction?: 'ASC' | 'DESC';
    }[];
    limit?: number;
}
export declare class ExplorerService {
    private readonly saleRepo;
    constructor(saleRepo: Repository<Sale>);
    runQuery(body: ExplorerQueryBody): Promise<{
        rows: any[];
    }>;
}
export {};
