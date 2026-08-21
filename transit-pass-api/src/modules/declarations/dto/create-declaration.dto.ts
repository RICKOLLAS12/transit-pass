import {
  IsArray,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DeclarationType, EntryChannel } from '@prisma/client';
import { CreateDeclarationItemDto } from './create-declaration-item.dto';

export class CreateDeclarationDto {
  // ── Type ──────────────────────────────────────────────────────────────────

  @ApiProperty({ enum: DeclarationType, example: DeclarationType.COLIS })
  @IsEnum(DeclarationType)
  type: DeclarationType;

  // ── Declarant info ────────────────────────────────────────────────────────

  @ApiProperty({ example: 'Rick Ollandzobo' })
  @IsString()
  @IsNotEmpty()
  declarantName: string;

  @ApiProperty({ example: '+242061234567' })
  @IsString()
  @IsNotEmpty()
  declarantPhone: string;

  @ApiPropertyOptional({ example: 'rick@email.com' })
  @IsEmail()
  @IsOptional()
  declarantEmail?: string;

  // ── Entry info ────────────────────────────────────────────────────────────

  @ApiProperty({ enum: EntryChannel, example: EntryChannel.AIR })
  @IsEnum(EntryChannel)
  entryChannel: EntryChannel;

  @ApiProperty({ example: 'Chine' })
  @IsString()
  @IsNotEmpty()
  countryOfOrigin: string;

  // ── COLIS / COMMERCIAL ────────────────────────────────────────────────────

  @ApiPropertyOptional({ example: 'RB123456789CN' })
  @ValidateIf((o) => o.type !== DeclarationType.VOYAGEUR)
  @IsString()
  @IsNotEmpty()
  trackingNumber?: string;

  @ApiPropertyOptional({ example: 'Électronique' })
  @ValidateIf((o) => o.type !== DeclarationType.VOYAGEUR)
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({ example: '2 téléphones Samsung, 1 ordinateur portable' })
  @IsString()
  @IsOptional()
  contentDescription?: string;

  @ApiPropertyOptional({ example: 0.8 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  approximateWeight?: number;

  @ApiPropertyOptional({ example: 600 })
  @ValidateIf((o) => o.type !== DeclarationType.VOYAGEUR)
  @IsNumber()
  @Min(0.01)
  declaredValue?: number;

  @ApiPropertyOptional({ example: 'USD', default: 'USD' })
  @IsString()
  @IsOptional()
  currency?: string = 'USD';

  // ── VOYAGEUR ──────────────────────────────────────────────────────────────

  @ApiPropertyOptional({ type: [CreateDeclarationItemDto] })
  @ValidateIf((o) => o.type === DeclarationType.VOYAGEUR)
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDeclarationItemDto)
  items?: CreateDeclarationItemDto[];
}
