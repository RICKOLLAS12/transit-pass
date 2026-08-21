import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { EntryChannel } from '@prisma/client';

export class CreateParcelReceptionDto {
  @ApiProperty({ example: 'RB123456789CN' })
  @IsString()
  @IsNotEmpty()
  trackingNumber: string;

  @ApiProperty({ enum: EntryChannel, example: EntryChannel.AIR })
  @IsEnum(EntryChannel)
  entryChannel: EntryChannel;

  @ApiProperty({ example: 'Chine' })
  @IsString()
  @IsNotEmpty()
  countryOfOrigin: string;

  @ApiPropertyOptional({ example: 'Shenzhen Electronics Ltd' })
  @IsString()
  @IsOptional()
  senderName?: string;

  @ApiPropertyOptional({ example: 'Shenzhen' })
  @IsString()
  @IsOptional()
  senderCity?: string;

  @ApiPropertyOptional({ example: 'Rick Ollandzobo' })
  @IsString()
  @IsOptional()
  recipientName?: string;

  @ApiPropertyOptional({ example: 'Brazzaville' })
  @IsString()
  @IsOptional()
  recipientCity?: string;

  @ApiPropertyOptional({ example: 'Samsung Galaxy S25' })
  @IsString()
  @IsOptional()
  contentDescription?: string;

  @ApiPropertyOptional({ example: 600 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  declaredValue?: number;

  @ApiPropertyOptional({ example: 'USD' })
  @IsString()
  @IsOptional()
  currency?: string;

  @ApiPropertyOptional({ example: 0.8 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  weight?: number;

  @ApiPropertyOptional({ example: 'Zone B - Étagère 3' })
  @IsString()
  @IsOptional()
  warehouse?: string;

  @ApiPropertyOptional({ example: 'Colis en bon état' })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiPropertyOptional({ type: [String], example: [] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  photos?: string[];
}
