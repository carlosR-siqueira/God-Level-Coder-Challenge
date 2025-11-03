import { ApiProperty } from '@nestjs/swagger';

export class DashboardStatsDto {
  @ApiProperty({ description: 'Total de vendas' })
  totalSales: number;

  @ApiProperty({ description: 'Total de receita' })
  totalRevenue: number;

  @ApiProperty({ description: 'Ticket médio' })
  averageTicket: number;

  @ApiProperty({ description: 'Total de clientes' })
  totalCustomers: number;

  @ApiProperty({ description: 'Taxa de conversão' })
  conversionRate: number;

  @ApiProperty({ description: 'Vendas por canal', type: Object })
  salesByChannel: Record<string, number>;

  @ApiProperty({ description: 'Vendas por status', type: Object })
  salesByStatus: Record<string, number>;

  @ApiProperty({ description: 'Vendas recentes', type: Array })
  recentSales: any[];

  @ApiProperty({ description: 'Vendas por período', type: Array })
  salesTrend: Array<{ date: string; value: number }>;
  
  @ApiProperty({ description: 'Vendas por dia', type: Array })
  salesByDay: Array<{ date: string; value: number }>;
}
