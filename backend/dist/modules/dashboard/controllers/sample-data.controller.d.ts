import { SampleDataService } from '../services/sample-data.service';
export declare class SampleDataController {
    private readonly sampleDataService;
    constructor(sampleDataService: SampleDataService);
    create(): Promise<{
        message: string;
        count: number;
    }>;
}
