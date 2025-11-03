import { SalesService } from '../services/sales.service';
import { Sale } from '../entities/sale.entity';
import { ProductAnalysisDto } from '../dto/product-analysis.dto';
import { ProductAnalysisResponseDto } from '../dto/product-analysis-response.dto';
export declare class SalesController {
    private readonly salesService;
    constructor(salesService: SalesService);
    findAll(): Promise<Sale[]>;
    findByDateRange(startDateStr: string, endDateStr: string): Promise<Sale[]>;
    findByStore(storeId: string): Promise<Sale[]>;
    findByChannel(channelId: string): Promise<Sale[]>;
    findOne(id: string): Promise<Sale>;
    findByStatus(status: string): Promise<Sale[]>;
    findByStatusPaginated(status: string, page?: number, limit?: number): Promise<{
        data: Sale[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    analyzeProducts(filters: ProductAnalysisDto): Promise<ProductAnalysisResponseDto>;
}
