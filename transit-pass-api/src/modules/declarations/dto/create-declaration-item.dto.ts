import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ItemUsage } from '@prisma/client';

export class CreateDeclarationItemDto {
  @ApiProperty({ example: 'phone' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiPropertyOptional({ example: 'Samsung' })
  @IsString()
  @IsOptional()
  brand?: string;

  @ApiPropertyOptional({ example: 'Galaxy S25' })
  @IsString()
  @IsOptional()
  model?: string;

  @ApiPropertyOptional({ example: '356938035643809' })
  @IsString()
  @IsOptional()
  imei?: string;

  @ApiPropertyOptional({ example: 'C02XG2JHQ6GN' })
  @IsString()
  @IsOptional()
  serialNumber?: string;

  @ApiPropertyOptional({ example: 1, default: 1 })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  quantity?: number = 1;

  @ApiProperty({ example: 600 })
  @IsNumber()
  @Min(0.01)
  declaredValue: number;

  @ApiPropertyOptional({ example: 'USD', default: 'USD' })
  @IsString()
  @IsOptional()
  currency?: string = 'USD';

  @ApiProperty({ enum: ItemUsage, example: ItemUsage.PERSONAL })
  @IsEnum(ItemUsage)
  usage: ItemUsage;
}
