import { IsNotEmpty, IsNumber, IsOptional, IsString, IsEnum, Min } from 'class-validator';
import { FamilyAccount } from '@prisma/client';

export class ExchangeSaleDto {
  @IsString()
  @IsNotEmpty()
  returnedSaleItemId: string;

  @IsString()
  @IsNotEmpty()
  newProductId: string;

  @IsNumber()
  @Min(0)
  newProductFinalPrice: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  cashDifferenceAmount?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  transferDifferenceAmount?: number;

  @IsEnum(FamilyAccount)
  @IsOptional()
  destinationAccount?: FamilyAccount;

  @IsString()
  @IsOptional()
  sellerName?: string;

  @IsString()
  @IsOptional()
  comment?: string;
}
