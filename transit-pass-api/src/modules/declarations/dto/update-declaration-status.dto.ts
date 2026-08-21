import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { DeclarationStatus } from '@prisma/client';

export class UpdateDeclarationStatusDto {
  @ApiProperty({ enum: DeclarationStatus })
  @IsEnum(DeclarationStatus)
  status: DeclarationStatus;
}
