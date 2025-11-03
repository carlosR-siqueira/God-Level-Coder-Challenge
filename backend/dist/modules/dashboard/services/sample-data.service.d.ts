import { Repository } from 'typeorm';
import { Sale } from '../../sales/entities/sale.entity';
export declare class SampleDataService {
    private salesRepository;
    constructor(salesRepository: Repository<Sale>);
    createSampleData(): Promise<{
        message: string;
        count: number;
    }>;
}
