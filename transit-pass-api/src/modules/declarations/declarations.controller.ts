import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { DeclarationsService } from './declarations.service';
import { CreateDeclarationDto } from './dto/create-declaration.dto';
import { UpdateDeclarationStatusDto } from './dto/update-declaration-status.dto';
import { DeclarationStatus, DeclarationType, EntryChannel } from '@prisma/client';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('declarations')
@Controller('declarations')
export class DeclarationsController {
  constructor(private readonly service: DeclarationsService) {}

  // ── Public ─────────────────────────────────────────────────────────────

  @Post()
  @ApiOperation({ summary: 'Soumettre une déclaration (public)' })
  create(@Body() dto: CreateDeclarationDto) {
    return this.service.create(dto);
  }

  @Get('check/:declarationNumber')
  @ApiOperation({ summary: 'Vérifier une déclaration par son numéro (public)' })
  @ApiParam({ name: 'declarationNumber', example: 'TRP-2025-00001' })
  checkByNumber(@Param('declarationNumber') declarationNumber: string) {
    return this.service.checkByNumber(declarationNumber);
  }

  // ── Agent ──────────────────────────────────────────────────────────────

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Lister les déclarations (agent)' })
  @ApiQuery({ name: 'channel', enum: EntryChannel, required: false })
  @ApiQuery({ name: 'status', enum: DeclarationStatus, required: false })
  @ApiQuery({ name: 'type', enum: DeclarationType, required: false })
  findAll(
    @Query('channel') channel?: string,
    @Query('status') status?: DeclarationStatus,
    @Query('type') type?: DeclarationType,
  ) {
    return this.service.findAll({ channel, status, type });
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: "Détail complet d'une déclaration (agent)" })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Mettre à jour le statut (agent)' })
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateDeclarationStatusDto,
  ) {
    return this.service.updateStatus(id, dto);
  }

  @Post(':id/examine')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: "Finaliser l'examen d'un colis (agent)" })
  examine(@Param('id') id: string, @CurrentUser() user: any) {
    return this.service.examine(id, user.id);
  }
}
