// src/modules/dashboard/dto/dashboard-filter.dto.ts
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsDateString, IsEnum, IsNumber, IsString, IsPositive, Min, Max } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export enum TimeRange {
  TODAY = 'today',
  YESTERDAY = 'yesterday',
  LAST_7_DAYS = 'last7days',
  LAST_30_DAYS = 'last30days',
  THIS_MONTH = 'thisMonth',
  LAST_MONTH = 'lastMonth',
  CUSTOM = 'custom'
}

export enum GroupBy {
  HOUR = 'hour',
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month'
}

export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  READY = 'ready',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded'
}

export enum PaymentMethod {
  CASH = 'cash',
  CREDIT_CARD = 'credit_card',
  DEBIT_CARD = 'debit_card',
  PIX = 'pix',
  MEAL_VOUCHER = 'meal_voucher',
  BANK_TRANSFER = 'bank_transfer',
  OTHER = 'other'
}

export class DashboardFilterDto {
  @ApiPropertyOptional({ 
    description: 'Período de tempo', 
    enum: TimeRange,
    default: TimeRange.TODAY
  })
  @IsOptional()
  @IsEnum(TimeRange)
  timeRange?: TimeRange = TimeRange.TODAY;

  @ApiPropertyOptional({ 
    description: 'Data inicial (apenas quando timeRange = custom)',
    example: '2023-01-01'
  })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiPropertyOptional({ 
    description: 'Data final (apenas quando timeRange = custom)',
    example: '2023-12-31'
  })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({ 
    description: 'Agrupar por', 
    enum: GroupBy,
    default: GroupBy.DAY
  })
  @IsOptional()
  @IsEnum(GroupBy)
  groupBy?: GroupBy = GroupBy.DAY;

  @ApiPropertyOptional({ 
    description: 'ID do restaurante',
    example: 1
  })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  restaurantId?: number;

  @ApiPropertyOptional({ 
    description: 'ID da categoria',
    example: 1
  })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  categoryId?: number;

  @ApiPropertyOptional({ 
    description: 'ID do canal de venda (iFood, Rappi, etc.)',
    example: 1
  })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  salesChannelId?: number;

  @ApiPropertyOptional({ 
    description: 'Status do pedido',
    enum: OrderStatus,
    isArray: true
  })
  @IsOptional()
  @Transform(({ value }) => (Array.isArray(value) ? value : [value]))
  @IsEnum(OrderStatus, { each: true })
  status?: OrderStatus[];

  @ApiPropertyOptional({ 
    description: 'ID do produto',
    example: 1
  })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  productId?: number;

  @ApiPropertyOptional({ 
    description: 'Método de pagamento',
    enum: PaymentMethod,
    isArray: true
  })
  @IsOptional()
  @Transform(({ value }) => (Array.isArray(value) ? value : [value]))
  @IsEnum(PaymentMethod, { each: true })
  paymentMethod?: PaymentMethod[];

  @ApiPropertyOptional({ 
    description: 'Valor mínimo do pedido',
    example: 50.00,
    type: Number
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  minAmount?: number;

  @ApiPropertyOptional({ 
    description: 'Valor máximo do pedido',
    example: 200.00,
    type: Number
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  maxAmount?: number;

  @ApiPropertyOptional({ 
    description: 'Termo de busca (nome do cliente, telefone, etc.)',
    example: 'João Silva'
  })
  @IsOptional()
  @IsString()
  searchTerm?: string;

  @ApiPropertyOptional({ 
    description: 'Número da página para paginação',
    example: 1,
    default: 1
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ 
    description: 'Quantidade de itens por página',
    example: 10,
    default: 10
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 10;
}