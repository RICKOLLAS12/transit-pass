import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateFeeDto {
  @ApiProperty({ example: 'Frais de manutention' })
  @IsString()
  @IsNotEmpty()
  type: string;

  @ApiProperty({ example: 5000 })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiPropertyOptional({ example: 'Frais de manutention aéroportuaire' })
  @IsString()
  @IsOptional()
  description?: string;
}
