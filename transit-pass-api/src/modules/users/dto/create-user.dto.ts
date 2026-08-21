import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { EntryChannel } from '@prisma/client';

export class CreateUserDto {
  @ApiProperty({ example: 'Jean Mbemba' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: '+242064000000' })
  @IsString()
  @IsNotEmpty()
  phone: string;

  @ApiProperty({ example: 'jean.mbemba@transit.cg' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password123!' })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({ example: 'uuid-of-role' })
  @IsString()
  @IsNotEmpty()
  roleId: string;

  @ApiPropertyOptional({ enum: EntryChannel })
  @IsEnum(EntryChannel)
  @IsOptional()
  channel?: EntryChannel;
}
