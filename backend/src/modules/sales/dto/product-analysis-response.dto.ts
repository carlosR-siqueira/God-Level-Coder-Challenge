import { ApiProperty } from '@nestjs/swagger';

export class ProductAnalysisItemDto {
  @ApiProperty({
    description: 'ID do produto',
    example: 1
  })
  productId: number;

  @ApiProperty({
    description: 'Nome do produto',
    example: 'X-Burger Especial'
  })
  productName: string;

  @ApiProperty({
    description: 'ID da categoria',
    example: 1
  })
  categoryId: number;

  @ApiProperty({
    description: 'Nome da categoria',
    example: 'Burgers'
  })
  categoryName: string;

  @ApiProperty({
    description: 'Quantidade total vendida',
    example: 150
  })
  quantity: number;

  @ApiProperty({
    description: 'Receita total gerada',
    example: 3750.00
  })
  revenue: number;

  @ApiProperty({
    description: 'Ticket médio do produto',
    example: 25.00
  })
  averageTicket: number;
}

export class ProductAnalysisResponseDto {
  @ApiProperty({
    description: 'Data/hora de início da análise',
    type: String,
    format: 'date-time'
  })
  startDate: Date;

  @ApiProperty({
    description: 'Data/hora de fim da análise',
    type: String,
    format: 'date-time'
  })
  endDate: Date;

  @ApiProperty({
    description: 'Filtros aplicados na análise',
    type: Object,
    example: {
      channelIds: [1, 2],
      categoryIds: [3],
      dayOfWeek: 4,
      startHour: 18,
      endHour: 22
    }
  })
  filters: Record<string, any>;

  @ApiProperty({
    description: 'Lista de produtos com suas métricas',
    type: [ProductAnalysisItemDto]
  })
  products: ProductAnalysisItemDto[];

  @ApiProperty({
    description: 'Métricas gerais',
    type: Object,
    example: {
      totalProducts: 45,
      totalQuantity: 1200,
      totalRevenue: 30000.00,
      averageTicket: 25.00
    }
  })
  summary: {
    totalProducts: number;
    totalQuantity: number;
    totalRevenue: number;
    averageTicket: number;
  };
}
