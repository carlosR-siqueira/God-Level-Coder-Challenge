import { IsString, IsNumber, IsBoolean, IsOptional, IsPositive, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ description: 'ID da categoria do produto', example: 1 })
  @IsNumber()
  @IsPositive()
  categoryId: number;

  @ApiProperty({ description: 'ID da marca do produto', example: 1 })
  @IsNumber()
  @IsPositive()
  brandId: number;

  @ApiProperty({ description: 'ID da sub-marca do produto (opcional)', example: 1, required: false })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  subBrandId?: number;

  @ApiProperty({ description: 'Nome do produto', example: 'Produto Exemplo' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Descrição do produto', example: 'Descrição detalhada do produto', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Código interno do produto', example: 'PROD001', required: false })
  @IsString()
  @IsOptional()
  internalCode?: string;

  @ApiProperty({ description: 'Código de barras do produto', example: '7891234567890', required: false })
  @IsString()
  @IsOptional()
  barCode?: string;

  @ApiProperty({ description: 'Preço de venda do produto', example: 99.90 })
  @IsNumber()
  @IsPositive()
  salePrice: number;

  @ApiProperty({ description: 'Preço de custo do produto', example: 50.00, required: false })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  costPrice?: number;

  @ApiProperty({ description: 'Quantidade em estoque', example: 100, default: 0 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  stockQuantity?: number = 0;

  @ApiProperty({ description: 'Estoque mínimo desejado', example: 10, default: 0 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  minStock?: number = 0;

  @ApiProperty({ description: 'Se o produto está ativo', example: true, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true;

  @ApiProperty({ description: 'Se o produto tem controle de estoque', example: true, default: true })
  @IsBoolean()
  @IsOptional()
  hasStockControl?: boolean = true;

  @ApiProperty({ description: 'Se o produto é um combo', example: false, default: false })
  @IsBoolean()
  @IsOptional()
  isCombo?: boolean = false;
}
