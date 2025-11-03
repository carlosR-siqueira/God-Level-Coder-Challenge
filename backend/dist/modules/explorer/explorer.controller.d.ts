import { ExplorerService } from './explorer.service';
export declare class ExplorerController {
    private readonly explorerService;
    constructor(explorerService: ExplorerService);
    query(body: any): Promise<{
        rows: any[];
    }>;
}
