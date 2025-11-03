import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Sale } from '../../sales/entities/sale.entity';
import { DashboardStatsDto } from '../dto/dashboard-stats.dto';
import { SalesReportService, SalesByChannel } from '../../sales/reports/services/sales-report.service';

interface SaleChannelSummary {
  channelId: number;
  channelName?: string; // Nome do canal (opcional para compatibilidade)
  count: number;
  total: number;
}

interface SaleStatusSummary {
  status: string;
  count: number;
  total: number;
}

type DashboardFilters = {
  dateRange?: { from?: string; to?: string };
  channel?: number;
  status?: string;
  customerName?: string;
};

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Sale)
    private salesRepository: Repository<Sale>,
    private salesReportService: SalesReportService,
  ) {}

  async getDashboardStats(filters?: DashboardFilters): Promise<DashboardStatsDto> {
    console.log('Iniciando busca de estatísticas do dashboard...');
    try {
      // Ajustar para buscar os últimos 90 dias para garantir que pegamos dados
      const endDate = filters?.dateRange?.to ? new Date(filters.dateRange.to) : new Date();
      const startDate = filters?.dateRange?.from ? new Date(filters.dateRange.from) : new Date();
      if (!filters?.dateRange?.from) {
        startDate.setDate(startDate.getDate() - 30);
      }

      console.log('Período de busca:', {
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        now: new Date().toISOString()
      });

      // Verificar se existem vendas no banco
      const totalVendas = await this.salesRepository.count();
      console.log(`Total de vendas no banco: ${totalVendas}`);

      if (totalVendas === 0) {
        console.log('Nenhuma venda encontrada no banco. Considere criar dados de exemplo.');
      }

      // Obter resumo de vendas
      const salesSummary = await this.getSalesSummary(startDate, endDate, filters);
      console.log('Resumo de vendas:', salesSummary);

      // Obter contagem de clientes únicos
      const uniqueCustomers = await this.getUniqueCustomersCount(startDate, endDate, filters);
      console.log('Clientes únicos:', uniqueCustomers);

      // Obter vendas por canal
      const salesByChannel = await this.getSalesByChannel(startDate, endDate, filters);
      console.log('Vendas por canal:', salesByChannel);

      // Obter vendas por status
      const salesByStatus = await this.getSalesByStatus(startDate, endDate, filters);
      console.log('Vendas por status:', salesByStatus);

      // Obter vendas recentes (últimas 5) com filtros
      const recentSales = await this.getRecentSales(10, startDate, endDate, filters);
      console.log('Vendas recentes:', recentSales.length);

      // Calcular tendência de vendas no período selecionado
      const salesTrend = await this.getSalesTrendBetween(startDate, endDate, filters);
      console.log('Tendência de vendas:', salesTrend);

      // Formatar os dados para o frontend
      const formattedRecentSales = this.formatRecentSales(recentSales);
      console.log('Vendas recentes formatadas:', formattedRecentSales.length);

      // Calcular métricas adicionais
      const conversionRate = this.calculateConversionRate();

      console.log('Métricas calculadas:', {
        totalSales: salesSummary.count,
        totalRevenue: salesSummary.total,
        uniqueCustomers,
        conversionRate
      });

      // Formatar o salesTrend para o formato esperado pelo frontend
      const formattedSalesTrend = salesTrend.map(item => ({
        date: item.date,
        value: item.count
      }));
      
      console.log('Dados formatados para o frontend:', {
        totalSales: salesSummary.count,
        totalRevenue: salesSummary.total,
        totalCustomers: uniqueCustomers,
        conversionRate,
        recentSalesCount: formattedRecentSales.length,
        salesTrendCount: formattedSalesTrend.length
      });

      // Calcular ticket médio
      const averageTicket = salesSummary.count > 0 ? salesSummary.total / salesSummary.count : 0;
      
      console.log('Métricas finais:', {
        totalSales: salesSummary.count,
        totalRevenue: salesSummary.total,
        averageTicket,
        totalCustomers: uniqueCustomers,
        salesTrendLength: formattedSalesTrend.length
      });

      // Retornar os dados formatados para o frontend
      return {
        totalSales: salesSummary.count,
        totalRevenue: salesSummary.total,
        averageTicket, // Adicionando o ticket médio
        totalCustomers: uniqueCustomers,
        conversionRate,
        salesByChannel: this.formatSalesByChannel(salesByChannel),
        salesByStatus: this.formatSalesByStatus(salesByStatus),
        recentSales: formattedRecentSales,
        salesByDay: formattedSalesTrend, // Mapeando para o nome esperado pelo frontend
        salesTrend: formattedSalesTrend // Mantendo para compatibilidade
      };
    } catch (error) {
      console.error('Erro ao buscar estatísticas do dashboard:', error);
      // Retornar dados vazios em caso de erro
      const emptyStats = this.getEmptyDashboardStats();
      console.log('Retornando estatísticas vazias devido ao erro:', emptyStats);
      return emptyStats;
    }
  }

  private async getSalesSummary(startDate: Date, endDate: Date, filters?: DashboardFilters) {
    // Converter as datas para o formato YYYY-MM-DD para evitar problemas de fuso horário
    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = endDate.toISOString().split('T')[0];
    
    console.log('Executando getSalesSummary com datas:', { 
      startDate: startDateStr, 
      endDate: endDateStr,
      startDateISO: startDate.toISOString(),
      endDateISO: endDate.toISOString()
    });
    
    try {
      const query = this.salesRepository
        .createQueryBuilder('sale')
        .select('COUNT(sale.id)', 'count')
        .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
        .where('DATE(sale.created_at) BETWEEN :startDate AND :endDate', { 
          startDate: startDateStr, 
          endDate: endDateStr 
        });

      if (filters?.channel) query.andWhere('sale.channel_id = :channel', { channel: filters.channel });
      if (filters?.status) query.andWhere('sale.sale_status_desc = :status', { status: filters.status });
      if (filters?.customerName) query.andWhere('sale.customer_name ILIKE :customer', { customer: `%${filters.customerName}%` });
      
      const sql = query.getSql();
      console.log('Query SQL gerada:', sql);
      
      const result = await query.getRawOne();
      
      console.log('Resultado bruto da consulta:', result);
      
      const count = parseInt(result?.count || '0', 10);
      const total = parseFloat(result?.total || '0');
      
      console.log('Total de vendas:', count);
      console.log('Valor total:', total);
      
      return { count, total };
    } catch (error) {
      console.error('Erro ao buscar resumo de vendas:', error);
      return { count: 0, total: 0 };
    }
  }

  private async getUniqueCustomersCount(startDate: Date, endDate: Date, filters?: DashboardFilters): Promise<number> {
    // Converter as datas para o formato YYYY-MM-DD para evitar problemas de fuso horário
    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = endDate.toISOString().split('T')[0];
    
    try {
      const result = await this.salesRepository
        .createQueryBuilder('sale')
        .select('COUNT(DISTINCT sale.customer_id)', 'count')
        .where('DATE(sale.created_at) BETWEEN :startDate AND :endDate', { 
          startDate: startDateStr, 
          endDate: endDateStr 
        })
        .andWhere(filters?.channel ? 'sale.channel_id = :channel' : '1=1', { channel: filters?.channel })
        .andWhere(filters?.status ? 'sale.sale_status_desc = :status' : '1=1', { status: filters?.status })
        .andWhere(filters?.customerName ? 'sale.customer_name ILIKE :customer' : '1=1', { customer: `%${filters?.customerName || ''}%` })
        .getRawOne();
      
      const count = parseInt(result?.count || '0', 10);
      console.log('Clientes únicos encontrados:', count);
      
      return count;
    } catch (error) {
      console.error('Erro ao buscar clientes únicos:', error);
      return 0;
    }
  }

  private async getSalesByChannel(startDate: Date, endDate: Date, filters?: DashboardFilters): Promise<SaleChannelSummary[]> {
    // Converter as datas para o formato YYYY-MM-DD para evitar problemas de fuso horário
    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = endDate.toISOString().split('T')[0];
    
    try {
      const results = await this.salesRepository
        .createQueryBuilder('sale')
        .innerJoin('sale.channel', 'channel') // Adiciona o join com a tabela de canais
        .select('sale.channel_id', 'channelId')
        .addSelect('channel.name', 'channelName') // Seleciona o nome do canal
        .addSelect('COUNT(sale.id)', 'count')
        .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
        .where('DATE(sale.created_at) BETWEEN :startDate AND :endDate', { 
          startDate: startDateStr, 
          endDate: endDateStr 
        })
        .andWhere(filters?.status ? 'sale.sale_status_desc = :status' : '1=1', { status: filters?.status })
        .andWhere(filters?.customerName ? 'sale.customer_name ILIKE :customer' : '1=1', { customer: `%${filters?.customerName || ''}%` })
        .groupBy('sale.channel_id, channel.name') // Agrupa também pelo nome do canal
        .getRawMany();
      
      console.log('Vendas por canal:', results);
      
      return results.map(r => ({
        channelId: r.channelId || 0,
        channelName: r.channelName || `Canal ${r.channelId}`, // Usa o nome do canal ou um valor padrão
        count: parseInt(r.count, 10),
        total: parseFloat(r.total || '0')
      }));
    } catch (error) {
      console.error('Erro ao buscar vendas por canal:', error);
      return [];
    }
  }

  private async getSalesByStatus(startDate: Date, endDate: Date, filters?: DashboardFilters): Promise<SaleStatusSummary[]> {
    // Converter as datas para o formato YYYY-MM-DD para evitar problemas de fuso horário
    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = endDate.toISOString().split('T')[0];
    
    try {
      const results = await this.salesRepository
        .createQueryBuilder('sale')
        .select('sale.sale_status_desc', 'status')
        .addSelect('COUNT(sale.id)', 'count')
        .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
        .where('DATE(sale.created_at) BETWEEN :startDate AND :endDate', { 
          startDate: startDateStr, 
          endDate: endDateStr 
        })
        .andWhere(filters?.channel ? 'sale.channel_id = :channel' : '1=1', { channel: filters?.channel })
        .andWhere(filters?.customerName ? 'sale.customer_name ILIKE :customer' : '1=1', { customer: `%${filters?.customerName || ''}%` })
        .groupBy('sale.sale_status_desc')
        .getRawMany();
      
      console.log('Vendas por status:', results);
      
      return results.map(r => ({
        status: r.status || 'Desconhecido',
        count: parseInt(r.count, 10),
        total: parseFloat(r.total || '0')
      }));
    } catch (error) {
      console.error('Erro ao buscar vendas por status:', error);
      return [];
    }
  }

  private async getRecentSales(limit: number, startDate: Date, endDate: Date, filters?: DashboardFilters): Promise<Array<{ id: number; created_date: string; total_amount: number; customer_name: string | null; sale_status_desc: string }>> {
    console.log(`Buscando as ${limit} vendas mais recentes...`);
    
    try {
      const qb = this.salesRepository
        .createQueryBuilder('sale')
        .leftJoin('customers', 'c', 'c.id = sale.customer_id')
        .select('sale.id', 'id')
        .addSelect('DATE(sale.created_at)', 'created_date')
        .addSelect('sale.total_amount', 'total_amount')
        .addSelect('COALESCE(sale.customer_name, c.customer_name)', 'customer_name')
        .addSelect('sale.sale_status_desc', 'sale_status_desc')
        .where('sale.created_at BETWEEN :start AND :end', { start: startDate.toISOString(), end: endDate.toISOString() })
        .orderBy('sale.created_at', 'DESC')
        .take(limit);

      if (filters?.channel) qb.andWhere('sale.channel_id = :channel', { channel: filters.channel });
      if (filters?.status) qb.andWhere('sale.sale_status_desc = :status', { status: filters.status });
      if (filters?.customerName) qb.andWhere('COALESCE(sale.customer_name, c.customer_name) ILIKE :customer', { customer: `%${filters.customerName}%` });

      const sales = await qb.getRawMany();
      
      console.log(`Encontradas ${sales.length} vendas recentes`);
      
      // Log detalhado das vendas encontradas para depuração
      if (sales.length > 0) {
        console.log('Primeira venda encontrada:', {
          id: sales[0].id,
          createdAt: sales[0].createdAt,
          totalAmount: sales[0].totalAmount,
          customerId: sales[0].customerId,
          channelId: sales[0].channelId,
          saleStatusDesc: sales[0].saleStatusDesc
        });
      }
      
      return sales;
    } catch (error) {
      console.error('Erro ao buscar vendas recentes:', error);
      return [];
    }
  }

  private async getSalesTrendBetween(startDate: Date, endDate: Date, filters?: DashboardFilters): Promise<{ date: string; count: number; total: number }[]> {
    console.log('Buscando tendência de vendas no período informado...');
    
    try {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      
      console.log(`Período da tendência: ${start.toISOString()} até ${end.toISOString()}`);
      
      // Primeiro, obter todos os dias no intervalo para garantir que tenhamos entradas mesmo sem vendas
      const allDates: Record<string, { date: string; count: number; total: number }> = {};
      const currentDate = new Date(start);
      
      while (currentDate <= endDate) {
        // Usar formato ISO yyyy-MM-dd
        const dateStr = currentDate.toISOString().split('T')[0];
        allDates[dateStr] = { 
          date: dateStr, 
          count: 0, 
          total: 0 
        };
        currentDate.setDate(currentDate.getDate() + 1);
      }
      
      // Agora buscar os dados reais do banco de dados
      const results = await this.salesRepository
        .createQueryBuilder('sale')
        .select('DATE(sale.created_at)', 'date')
        .addSelect('COUNT(sale.id)', 'count')
        .addSelect('COALESCE(SUM(sale.total_amount), 0)', 'total')
        .where('sale.created_at BETWEEN :startDate AND :endDate', { 
          startDate: start.toISOString(),
          endDate: end.toISOString()
        })
        .andWhere(filters?.channel ? 'sale.channel_id = :channel' : '1=1', { channel: filters?.channel })
        .andWhere(filters?.status ? 'sale.sale_status_desc = :status' : '1=1', { status: filters?.status })
        .andWhere(filters?.customerName ? 'sale.customer_name ILIKE :customer' : '1=1', { customer: `%${filters?.customerName || ''}%` })
        .groupBy('DATE(sale.created_at)')
        .orderBy('date', 'ASC')
        .getRawMany();
      
      console.log(`Dados de tendência de vendas (${results.length} dias com vendas):`, results);
      
      // Atualizar os dados reais no objeto de datas
      results.forEach(r => {
        const dateStr = (r.date instanceof Date ? r.date.toISOString().split('T')[0] : String(r.date)).slice(0, 10);
        
        if (allDates[dateStr]) {
          allDates[dateStr] = {
            date: dateStr,
            count: parseInt(r.count, 10) || 0,
            total: parseFloat(r.total || '0')
          };
        } else {
          console.warn(`Data retornada que não está no intervalo esperado: ${dateStr}`);
          // Adiciona a data de qualquer forma para não perder os dados
          allDates[dateStr] = {
            date: dateStr,
            count: parseInt(r.count, 10) || 0,
            total: parseFloat(r.total || '0')
          };
        }
      });
      
      // Converter para array e ordenar por data
      const trendData = Object.values(allDates).sort((a, b) => a.date.localeCompare(b.date));
      
      console.log(`Tendência de vendas processada (${trendData.length} dias no total):`, trendData);
      
      return trendData;
    } catch (error) {
      console.error('Erro ao buscar tendência de vendas:', error);
      // Retornar array vazio em caso de erro
      return [];
    }
  }

  private calculateConversionRate(): number {
    // Simulação de taxa de conversão (em um cenário real, isso viria de métricas de negócio)
    return Math.min(100, Math.floor(Math.random() * 100));
  }

  private formatSalesByChannel(sales: SaleChannelSummary[]): Record<string, number> {
    return sales.reduce((acc, item) => {
      // Usa o nome do canal se disponível, caso contrário, usa o ID
      const channelName = item.channelName || `Canal ${item.channelId}`;
      acc[channelName] = item.count;
      return acc;
    }, {} as Record<string, number>);
  }

  private formatSalesByStatus(sales: SaleStatusSummary[]): Record<string, number> {
    return sales.reduce((acc, item) => {
      acc[item.status] = item.count;
      return acc;
    }, {} as Record<string, number>);
  }

  private formatRecentSales(sales: Array<{ id: number; created_date: string; total_amount: number; customer_name: string | null; sale_status_desc: string }>) {
    if (!sales || !Array.isArray(sales)) {
      console.log('Nenhuma venda recente encontrada ou formato inválido');
      return [];
    }

    console.log(`Formatando ${sales.length} vendas recentes`);
    
    return sales.map(sale => ({
      id: sale.id,
      date: sale.created_date ? String(sale.created_date).slice(0, 10) : '1970-01-01',
      customer: sale.customer_name || 'N/A',
      amount: Number(sale.total_amount) || 0,
      status: sale.sale_status_desc || 'PENDENTE'
    }));
  }

  private formatSalesTrend(trendData: Array<{date: string, count: number}>) {
    return trendData.map(item => ({
      date: item.date,
      value: item.count
    }));
  }

  private getEmptyDashboardStats(): DashboardStatsDto {
    return {
      totalSales: 0,
      totalRevenue: 0,
      averageTicket: 0,
      totalCustomers: 0,
      conversionRate: 0,
      salesByChannel: {},
      salesByStatus: {},
      recentSales: [],
      salesTrend: [],
      salesByDay: []
    };
  }
}
