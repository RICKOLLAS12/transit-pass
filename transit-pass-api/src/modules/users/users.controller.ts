import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRolePermissionsDto } from './dto/update-role-permissions.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @Get('permissions')
  @ApiOperation({ summary: 'Liste des permissions disponibles' })
  getPermissions() {
    return this.service.getPermissions();
  }

  @Get('roles')
  @ApiOperation({ summary: 'Liste des rôles avec leurs permissions' })
  getRoles() {
    return this.service.getRoles();
  }

  @Post('roles')
  @ApiOperation({ summary: 'Créer un rôle avec des permissions' })
  createRole(@Body() dto: CreateRoleDto) {
    return this.service.createRole(dto);
  }

  @Patch('roles/:id/permissions')
  @ApiOperation({ summary: 'Mettre à jour les permissions d\'un rôle' })
  updateRolePermissions(
    @Param('id') id: string,
    @Body() dto: UpdateRolePermissionsDto,
  ) {
    return this.service.updateRolePermissions(id, dto);
  }

  @Post()
  @ApiOperation({ summary: 'Créer un agent / admin' })
  create(@Body() dto: CreateUserDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Liste des utilisateurs' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'un utilisateur' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier un utilisateur' })
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Désactiver un utilisateur (soft delete)' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
