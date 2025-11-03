import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsNumber, IsArray, IsString, IsIn } from 'class-validator';

export class ProductAnalysisDto {
  @ApiProperty({
    description: 'Data inicial para a análise (YYYY-MM-DD)',
    example: '2023-01-01',
    required: true
  })
  @IsDateString()
  startDate: string;

  @ApiProperty({
    description: 'Data final para a análise (YYYY-MM-DD)',
    example: '2023-12-31',
    required: true
  })
  @IsDateString()
  endDate: string;

  @ApiProperty({
    description: 'IDs dos canais para filtrar (opcional)',
    example: [1, 2, 3],
    required: false,
    type: [Number]
  })
  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  channelIds?: number[];

  @ApiProperty({
    description: 'IDs das categorias para filtrar (opcional)',
    example: [1, 2],
    required: false,
    type: [Number]
  })
  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  categoryIds?: number[];

  @ApiProperty({
    description: 'Dia da semana para filtrar (0-6, onde 0 é Domingo)',
    example: 4,
    required: false,
    minimum: 0,
    maximum: 6
  })
  @IsNumber()
  @IsOptional()
  @IsIn([0, 1, 2, 3, 4, 5, 6])
  dayOfWeek?: number;

  @ApiProperty({
    description: 'Hora inicial para filtrar (0-23)', 
    example: 18,
    required: false,
    minimum: 0,
    maximum: 23
  })
  @IsNumber()
  @IsOptional()
  @IsIn(Array.from({length: 24}, (_, i) => i))
  startHour?: number;

  @ApiProperty({
    description: 'Hora final para filtrar (0-23)',
    example: 22,
    required: false,
    minimum: 0,
    maximum: 23
  })
  @IsNumber()
  @IsOptional()
  @IsIn(Array.from({length: 24}, (_, i) => i))
  endHour?: number;

  @ApiProperty({
    description: 'Ordenação dos resultados',
    example: 'quantity',
    enum: ['quantity', 'revenue'],
    required: false,
    default: 'quantity'
  })
  @IsString()
  @IsOptional()
  @IsIn(['quantity', 'revenue'])
  orderBy?: 'quantity' | 'revenue';

  @ApiProperty({
    description: 'Ordem de classificação',
    example: 'DESC',
    enum: ['ASC', 'DESC'],
    required: false,
    default: 'DESC'
  })
  @IsString()
  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  orderDirection?: 'ASC' | 'DESC';

  @ApiProperty({
    description: 'Número máximo de resultados a serem retornados',
    example: 10,
    required: false,
    default: 10
  })
  @IsNumber()
  @IsOptional()
  limit?: number;
}
