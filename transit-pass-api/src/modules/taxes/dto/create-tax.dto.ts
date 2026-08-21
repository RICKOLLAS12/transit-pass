import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CalculationMode, TaxType } from '@prisma/client';

export class CreateTaxDto {
  @ApiPropertyOptional({ example: 'Taxe SIM', description: 'Optionnel si ruleId fourni' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ enum: TaxType, example: TaxType.SIM, description: 'Optionnel si ruleId fourni' })
  @IsEnum(TaxType)
  @IsOptional()
  taxType?: TaxType;

  @ApiPropertyOptional({ enum: CalculationMode, example: CalculationMode.FIXED, description: 'Optionnel si ruleId fourni' })
  @IsEnum(CalculationMode)
  @IsOptional()
  calculationMode?: CalculationMode;

  @ApiPropertyOptional({ example: 600, description: 'Valeur de base pour le calcul en pourcentage' })
  @IsNumber()
  @Min(0)
  @IsOptional()
  baseValue?: number;

  @ApiPropertyOptional({ example: 0.15, description: 'Taux si calculationMode = PERCENTAGE' })
  @IsNumber()
  @Min(0)
  @IsOptional()
  rate?: number;

  @ApiPropertyOptional({ example: 50, description: 'Montant si calculationMode = FIXED' })
  @IsNumber()
  @Min(0)
  @IsOptional()
  amount?: number;

  @ApiPropertyOptional({ description: 'Règle source (optionnel)' })
  @IsUUID()
  @IsOptional()
  ruleId?: string;
}
