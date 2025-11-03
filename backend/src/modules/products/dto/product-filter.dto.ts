import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsNumber, IsString, IsBoolean } from 'class-validator';

export class ProductFilterDto {
  @ApiPropertyOptional({ description: 'Nome do produto (busca parcial)' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: 'ID da categoria' })
  @IsNumber()
  @IsOptional()
  categoryId?: number;

  @ApiPropertyOptional({ description: 'ID da marca' })
  @IsNumber()
  @IsOptional()
  brandId?: number;

  @ApiPropertyOptional({ description: 'Código de barras' })
  @IsString()
  @IsOptional()
  barCode?: string;

  @ApiPropertyOptional({ description: 'Código interno' })
  @IsString()
  @IsOptional()
  internalCode?: string;

  @ApiPropertyOptional({ description: 'Apenas produtos ativos', default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true;

  @ApiPropertyOptional({ description: 'Página atual', default: 1 })
  @IsNumber()
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ description: 'Itens por página', default: 10, maximum: 100 })
  @IsNumber()
  @IsOptional()
  limit?: number = 10;
}
