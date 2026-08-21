import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateBatchDto {
  @IsString()
  @IsNotEmpty()
  code: string;
}

