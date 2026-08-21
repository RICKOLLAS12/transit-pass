import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CalculationMode, TaxType } from '@prisma/client';

export class CreateTaxRuleDto {
  @ApiProperty({ example: 'Taxe SIM' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ example: 'Appliquée sur tout équipement avec IMEI' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ enum: TaxType, example: TaxType.SIM })
  @IsEnum(TaxType)
  taxType: TaxType;

  @ApiProperty({ enum: CalculationMode, example: CalculationMode.FIXED })
  @IsEnum(CalculationMode)
  calculationMode: CalculationMode;

  @ApiPropertyOptional({ example: 50 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  fixedAmount?: number;

  @ApiPropertyOptional({ example: 0.15 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  rate?: number;

  @ApiPropertyOptional({
    example: {
      scope: 'per_item',
      categories: ['phone', 'tablet', 'router'],
      requiresImei: true,
    },
    description: 'Conditions JSON: scope, categories, requiresImei, entryChannels, usages, minValue, maxValue',
  })
  @IsObject()
  @IsOptional()
  conditions?: Record<string, any>;

  @ApiPropertyOptional({ example: ['téléphone', 'tablette'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  categoryValues?: string[];

  @ApiPropertyOptional({ example: true, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
