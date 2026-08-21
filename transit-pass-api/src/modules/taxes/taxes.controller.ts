import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { TaxesService } from './taxes.service';
import { CreateTaxDto } from './dto/create-tax.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('taxes')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@Controller()
export class TaxesController {
  constructor(private readonly service: TaxesService) {}

  @Get('declarations/:declarationId/taxes')
  @ApiOperation({ summary: 'Lister les taxes d\'une déclaration' })
  findAll(@Param('declarationId') declarationId: string) {
    return this.service.findByDeclaration(declarationId);
  }

  @Post('declarations/:declarationId/taxes')
  @ApiOperation({ summary: 'Ajouter une taxe à une déclaration (agent)' })
  create(
    @Param('declarationId') declarationId: string,
    @Body() dto: CreateTaxDto,
    @CurrentUser() user: any,
  ) {
    return this.service.create(declarationId, dto, user.id);
  }

  @Delete('taxes/:id')
  @ApiOperation({ summary: 'Supprimer une taxe (agent)' })
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.service.remove(id, user.id);
  }
}
