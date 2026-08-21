import { IsArray, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRoleDto {
  @ApiProperty({ example: 'AGENT_DOUANE' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: ['uuid-perm-1', 'uuid-perm-2'] })
  @IsArray()
  @IsString({ each: true })
  permissionIds: string[];
}
