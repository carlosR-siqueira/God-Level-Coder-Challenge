import { IsNumber, IsString, IsDateString, IsOptional, IsDecimal } from 'class-validator';

export class CreateSaleDto {
  @IsNumber()
  brandId: number;

  @IsNumber()
  @IsOptional()
  subBrandId?: number;

  @IsNumber()
  storeId: number;

  @IsNumber()
  channelId: number;

  @IsNumber()
  @IsOptional()
  customerId?: number;

  @IsString()
  saleNumber: string;

  @IsDateString()
  saleDate: Date;

  @IsDecimal()
  totalAmount: number;

  @IsDecimal()
  @IsOptional()
  discountAmount?: number;

  @IsDecimal()
  @IsOptional()
  deliveryFee?: number;

  @IsString()
  status: string;

  @IsString()
  @IsOptional()
  paymentMethod?: string;

  @IsString()
  @IsOptional()
  paymentStatus?: string;

  @IsNumber()
  @IsOptional()
  deliveryTime?: number;

  @IsNumber()
  @IsOptional()
  preparationTime?: number;
}
