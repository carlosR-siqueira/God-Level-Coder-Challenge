import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { Sale } from '../sales/entities/sale.entity';

type AllowedGroupBy = 'channel_id' | 'sale_status_desc' | 'date_day';
type AllowedMetric = 'count' | 'sum_total_amount';

interface ExplorerQueryBody {
  dateRange?: { from?: string; to?: string };
  filters?: Record<string, string | number | (string | number)[]>;
  groupBy?: AllowedGroupBy[];
  metrics?: AllowedMetric[];
  orderBy?: { field: string; direction?: 'ASC' | 'DESC' }[];
  limit?: number;
}

@Injectable()
export class ExplorerService {
  constructor(
    @InjectRepository(Sale)
    private readonly saleRepo: Repository<Sale>,
  ) {}

  async runQuery(body: ExplorerQueryBody) {
    const groupBy = body.groupBy?.length ? body.groupBy : [];
    const metrics = body.metrics?.length ? body.metrics : ['count'];
    const limit = Math.min(Math.max(body.limit || 100, 1), 1000);

    // Validate groupBy/metrics
    const invalidGroup = groupBy.find(g => !['channel_id', 'sale_status_desc', 'date_day'].includes(g));
    if (invalidGroup) throw new BadRequestException(`Invalid groupBy: ${invalidGroup}`);
    const invalidMetric = metrics.find(m => !['count', 'sum_total_amount'].includes(m));
    if (invalidMetric) throw new BadRequestException(`Invalid metric: ${invalidMetric}`);

    const qb = this.saleRepo.createQueryBuilder('sale');

    // Date range filter
    if (body.dateRange?.from || body.dateRange?.to) {
      const from = body.dateRange?.from || '1970-01-01';
      const to = body.dateRange?.to || '2999-12-31';
      qb.andWhere('DATE(sale.created_at) BETWEEN :from AND :to', { from, to });
    }

    // Generic filters (whitelisted columns only)
    const filterable = new Set(['channel_id', 'sale_status_desc', 'store_id', 'customer_id']);
    if (body.filters) {
      Object.entries(body.filters).forEach(([key, value]) => {
        if (!filterable.has(key)) return;
        if (Array.isArray(value)) {
          qb.andWhere(`sale.${key} IN (:...${key})`, { [key]: value });
        } else {
          qb.andWhere(`sale.${key} = :${key}`, { [key]: value });
        }
      });
    }

    // Selects
    const selects: string[] = [];
    const groups: string[] = [];

    groupBy.forEach(g => {
      if (g === 'date_day') {
        selects.push("DATE(sale.created_at) as date");
        groups.push('DATE(sale.created_at)');
      } else {
        selects.push(`sale.${g} as ${g}`);
        groups.push(`sale.${g}`);
      }
    });

    metrics.forEach(m => {
      if (m === 'count') selects.push('COUNT(sale.id) as count');
      if (m === 'sum_total_amount') selects.push('COALESCE(SUM(sale.total_amount), 0) as total');
    });

    if (!selects.length) selects.push('COUNT(sale.id) as count');
    qb.select(selects);
    if (groups.length) qb.groupBy(groups.join(', '));

    // orderBy
    body.orderBy?.forEach(o => {
      const dir = o.direction || 'DESC';
      const allowedOrder = new Set(['count', 'total', 'channel_id', 'sale_status_desc', 'date']);
      if (!allowedOrder.has(o.field)) return;
      qb.addOrderBy(o.field.includes('_') ? `sale.${o.field}` : o.field, dir as any);
    });

    qb.limit(limit);

    const rows = await qb.getRawMany();
    return { rows };
  }
}


