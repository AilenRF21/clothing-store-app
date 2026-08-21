import { IsNumber, IsOptional, IsString, IsBoolean, IsEnum, Min, IsDateString } from 'class-validator';
import { FamilyAccount } from '@prisma/client';

export class CreateExpenseDto {
  @IsNumber()
  @Min(1)
  amount: number;

  @IsString()
  @IsOptional()
  expenseTypeId?: string;

  @IsString()
  @IsOptional()
  expenseTypeName?: string;

  @IsBoolean()
  @IsOptional()
  isCashOutflow?: boolean;

  @IsEnum(FamilyAccount)
  @IsOptional()
  fromAccount?: FamilyAccount;

  @IsDateString()
  @IsOptional()
  date?: string;

  @IsString()
  @IsOptional()
  comment?: string;
}
