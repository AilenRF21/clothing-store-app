import { IsNotEmpty, IsNumber, IsOptional, IsString, IsEnum, Min, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FamilyAccount } from '@prisma/client';

class SaleItemDto {
  @IsString()
  @IsNotEmpty()
  productId: string;

  @IsString()
  @IsNotEmpty()
  productTitle: string;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  finalPrice: number;
}

export class CreateSaleDto {
  @IsString()
  @IsOptional()
  sellerName?: string; // Nombre de la persona que atiende (flexible)

  @IsNumber()
  @IsOptional()
  cashAmount?: number;

  @IsNumber()
  @IsOptional()
  transferAmount?: number;

  @IsEnum(FamilyAccount)
  @IsOptional()
  destinationAccount?: FamilyAccount; // AYLEN, PATRICIA, JAVIER o MILAGROS

  @IsString()
  @IsOptional()
  comment?: string; // Para que dejen asentado si hubo un error de tipeo

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SaleItemDto)
  items: SaleItemDto[]; // Las prendas que componen esta venta
}