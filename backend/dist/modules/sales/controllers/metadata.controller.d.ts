import { Repository } from 'typeorm';
import { Channel } from '../entities/channel.entity';
import { Sale } from '../entities/sale.entity';
export declare class MetadataController {
    private readonly channelRepo;
    private readonly saleRepo;
    constructor(channelRepo: Repository<Channel>, saleRepo: Repository<Sale>);
    channels(): Promise<{
        id: number;
        name: any;
        type: any;
    }[]>;
    statuses(): Promise<any[]>;
}
