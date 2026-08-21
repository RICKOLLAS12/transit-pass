import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({ example: 'téléphone' })
  @IsString()
  @IsNotEmpty()
  value: string;

  @ApiProperty({ example: 'Téléphone portable' })
  @IsString()
  @IsNotEmpty()
  label: string;

  @ApiProperty({ example: 'Électronique & Téléphonie' })
  @IsString()
  @IsNotEmpty()
  group: string;

  @ApiPropertyOptional({ example: true, default: false })
  @IsBoolean()
  @IsOptional()
  hasImei?: boolean;

  @ApiPropertyOptional({ example: 10 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  sortOrder?: number;
}
