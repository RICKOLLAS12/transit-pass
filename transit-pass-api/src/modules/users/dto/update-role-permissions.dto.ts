import { IsArray, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateRolePermissionsDto {
  @ApiProperty({ example: ['uuid-perm-1', 'uuid-perm-2'] })
  @IsArray()
  @IsString({ each: true })
  permissionIds: string[];
}
