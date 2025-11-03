// src/modules/reports/services/sales-report.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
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

@Injectable()
export class SalesReportService {
    constructor(
        @InjectRepository(Sale)
        private salesRepository: Repository<Sale>,
    ) {}

    /**
   * Lista as vendas mais recentes
   * @param limit Número máximo de vendas a retornar
   */
  async listRecentSales(limit: number = 10): Promise<Sale[]> {
    try {
      console.log(`Buscando ${limit} vendas mais recentes`);
      
      const sales = await this.salesRepository.find({
        order: { createdAt: 'DESC' },
        take: limit,
        relations: ['items', 'customer', 'channel']
      });

      console.log(`Encontradas ${sales.length} vendas`);
      return sales;
    } catch (error) {
      console.error('Erro ao buscar vendas recentes:', error);
      throw error;
    }
  }

  /**
   * Obtém vendas em um período específico
   */
    async getSalesByPeriod(startDate: Date, endDate: Date): Promise<Sale[]> {
        try {
            console.log('Buscando vendas no período:', {
                startDate: startDate.toISOString().split('T')[0],
                endDate: endDate.toISOString().split('T')[0]
            });

            // Verificar se existem vendas no banco
            const hasSales = await this.salesRepository.count() > 0;
            console.log('Existem vendas no banco?', hasSales);

            if (!hasSales) {
                console.log('Nenhuma venda encontrada no banco de dados');
                return [];
            }

            // Verificar datas mínimas e máximas no banco
            const [minMaxDates, count] = await Promise.all([
                this.salesRepository.createQueryBuilder('sale')
                    .select('MIN(sale.createdAt)', 'minDate')
                    .addSelect('MAX(sale.createdAt)', 'maxDate')
                    .getRawOne(),
                this.salesRepository.count()
            ]);

            console.log('Estatísticas do banco de dados:', {
                totalVendas: count,
                dataMaisAntiga: minMaxDates?.minDate,
                dataMaisRecente: minMaxDates?.maxDate
            });

            // Se não houver dados, retornar array vazio
            if (!minMaxDates || !minMaxDates.minDate) {
                console.log('Nenhuma data de venda encontrada no banco de dados');
                return [];
            }

            const sales = await this.salesRepository.find({
                where: {
                    createdAt: Between(startDate, endDate)
                },
                order: { createdAt: 'DESC' },
                relations: ['items', 'customer', 'channel'],
                take: 100 // Limitar para não sobrecarregar
            });

            console.log(`Encontradas ${sales.length} vendas no período`);
            if (sales.length > 0) {
                console.log('Primeira venda:', sales[0].createdAt);
                console.log('Última venda:', sales[sales.length - 1].createdAt);
            }

            return sales;
        } catch (error) {
            console.error('Erro detalhado em getSalesByPeriod:', {
                error: error.message,
                stack: error.stack,
                startDate,
                endDate
            });
            throw new Error(`Falha ao buscar vendas por período: ${error.message}`);
        }
    }

    async getSalesSummaryByStatus(): Promise<SalesByStatus[]> {
        try {
            console.log('Iniciando getSalesSummaryByStatus');
            const result = await this.salesRepository
                .createQueryBuilder('sale')
                .select('sale.sale_status_desc', 'status')
                .addSelect('COUNT(*)', 'count')
                .addSelect('SUM(sale.total_amount::float)', 'total')
                .groupBy('sale.sale_status_desc')
                .getRawMany();
            
            console.log('Resultado da consulta por status:', JSON.stringify(result, null, 2));
            return result;
        } catch (error) {
            console.error('Erro detalhado em getSalesSummaryByStatus:', error);
            if (error instanceof Error) {
                console.error('Stack trace:', error.stack);
            }
            throw new Error(`Falha ao buscar resumo de vendas por status: ${error.message}`);
        }
    }

    async getSalesByChannel(): Promise<SalesByChannel[]> {
        try {
            console.log('Iniciando getSalesByChannel');
            const result = await this.salesRepository
                .createQueryBuilder('sale')
                .select('sale.channel_id', 'channelId')
                .addSelect('COUNT(*)', 'count')
                .addSelect('SUM(sale.total_amount::float)', 'total')
                .groupBy('sale.channel_id')
                .getRawMany();
            
            console.log('Resultado da consulta por canal:', JSON.stringify(result, null, 2));
            return result;
        } catch (error) {
            console.error('Erro detalhado em getSalesByChannel:', error);
            if (error instanceof Error) {
                console.error('Stack trace:', error.stack);
            }
            throw new Error(`Falha ao buscar vendas por canal: ${error.message}`);
        }
    }

    async comparePeriods(params: { current: { startDate: Date; endDate: Date }; previous: { startDate: Date; endDate: Date } }) {
        const { current, previous } = params;

        const [currentSummary, previousSummary, currentTrend] = await Promise.all([
            this.summaryBetween(current.startDate, current.endDate),
            this.summaryBetween(previous.startDate, previous.endDate),
            this.trendBetween(current.startDate, current.endDate),
        ]);

        const deltaCount = currentSummary.count - previousSummary.count;
        const deltaTotal = currentSummary.total - previousSummary.total;
        const pct = (a: number, b: number) => (b === 0 ? (a === 0 ? 0 : 100) : (a / b - 1) * 100);

        return {
            current: currentSummary,
            previous: previousSummary,
            deltas: {
                count: { abs: deltaCount, pct: pct(currentSummary.count, previousSummary.count) },
                total: { abs: deltaTotal, pct: pct(currentSummary.total, previousSummary.total) },
            },
            trend: currentTrend,
        };
    }

    private async summaryBetween(startDate: Date, endDate: Date): Promise<{ count: number; total: number }> {
        const res = await this.salesRepository
            .createQueryBuilder('sale')
            .select('COUNT(sale.id)', 'count')
            .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
            .where('sale.created_at BETWEEN :start AND :end', { start: startDate.toISOString(), end: endDate.toISOString() })
            .getRawOne();
        return { count: parseInt(res?.count || '0', 10), total: parseFloat(res?.total || '0') };
    }

    private async trendBetween(startDate: Date, endDate: Date): Promise<Array<{ date: string; count: number; total: number }>> {
        const rows = await this.salesRepository
            .createQueryBuilder('sale')
            .select('DATE(sale.created_at)', 'date')
            .addSelect('COUNT(sale.id)', 'count')
            .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
            .where('sale.created_at BETWEEN :start AND :end', { start: startDate.toISOString(), end: endDate.toISOString() })
            .groupBy('DATE(sale.created_at)')
            .orderBy('date', 'ASC')
            .getRawMany();
        return rows.map(r => ({ date: r.date, count: parseInt(r.count, 10) || 0, total: parseFloat(r.total || '0') }));
    }
}