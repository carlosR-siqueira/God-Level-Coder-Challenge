import { Repository } from 'typeorm';
import { Sale } from '../entities/sale.entity';
import { ProductAnalysisDto } from '../dto/product-analysis.dto';
import { ProductAnalysisResponseDto } from '../dto/product-analysis-response.dto';
export declare class SalesService {
    private salesRepository;
    constructor(salesRepository: Repository<Sale>);
    findAll(): Promise<Sale[]>;
    remove(id: number): Promise<void>;
    analyzeProducts(filters: ProductAnalysisDto): Promise<ProductAnalysisResponseDto>;
    findOne(id: number): Promise<Sale | null>;
    findByDateRange(startDate: Date, endDate: Date): Promise<Sale[]>;
    findByStore(storeId: number): Promise<Sale[]>;
    findByChannel(channelId: number): Promise<Sale[]>;
    findByStatus(status: string): Promise<Sale[]>;
    findByStatusPaginated(status: string, page?: number, limit?: number): Promise<[Sale[], number]>;
}
