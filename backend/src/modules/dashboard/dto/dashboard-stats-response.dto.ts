import { ApiProperty } from '@nestjs/swagger';

export class DashboardStatsResponseDto {
  @ApiProperty()
  totalSales: number;

  @ApiProperty()
  totalOrders: number;

  @ApiProperty()
  averageOrderValue: number;

  @ApiProperty()
  topProducts: Array<{
    id: number;
    name: string;
    quantity: number;
    revenue: number;
  }>;

  @ApiProperty()
  salesByChannel: Array<{
    channel: string;
    total: number;
  }>;

  @ApiProperty()
  ordersByStatus: Array<{
    status: string;
    count: number;
  }>;
}