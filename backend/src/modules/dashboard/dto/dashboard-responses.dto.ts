import { ApiProperty } from '@nestjs/swagger';

export class SalesSummaryResponseDto {
  @ApiProperty()
  totalSales: number;

  @ApiProperty()
  totalOrders: number;

  @ApiProperty()
  averageOrderValue: number;

  @ApiProperty()
  salesByChannel: {
    [key: string]: number;
  };
}

export class TopProductResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  quantity: number;

  @ApiProperty()
  revenue: number;
}

export class SalesTrendsResponseDto {
  @ApiProperty()
  trends: Array<{
    date: string;
    value: number;
  }>;
}

export class CustomerMetricsResponseDto {
  @ApiProperty()
  totalCustomers: number;

  @ApiProperty()
  newCustomers: number;

  @ApiProperty()
  returningCustomers: number;

  @ApiProperty()
  averageOrdersPerCustomer: number;
}