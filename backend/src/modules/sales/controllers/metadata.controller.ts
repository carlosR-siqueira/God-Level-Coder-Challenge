import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Channel } from '../entities/channel.entity';
import { Sale } from '../entities/sale.entity';

@ApiTags('metadata')
@Controller('metadata')
export class MetadataController {
  constructor(
    @InjectRepository(Channel) private readonly channelRepo: Repository<Channel>,
    @InjectRepository(Sale) private readonly saleRepo: Repository<Sale>,
  ) {}

  @Get('channels')
  async channels() {
    // Evita duplicados por nome (múltiplas marcas podem ter o mesmo canal, ex.: "iFood")
    const rows = await this.channelRepo.createQueryBuilder('c')
      .select('MIN(c.id)', 'id')
      .addSelect('c.name', 'name')
      .addSelect('c.type', 'type')
      .groupBy('c.name, c.type')
      .orderBy('c.name', 'ASC')
      .getRawMany();
    return rows.map(r => ({ id: Number(r.id), name: r.name, type: r.type }));
  }

  @Get('statuses')
  async statuses() {
    const rows = await this.saleRepo
      .createQueryBuilder('sale')
      .select('sale.sale_status_desc', 'status')
      .where('sale.sale_status_desc IS NOT NULL')
      .groupBy('sale.sale_status_desc')
      .orderBy('sale.sale_status_desc', 'ASC')
      .getRawMany();
    return rows.map(r => r.status);
  }
}


