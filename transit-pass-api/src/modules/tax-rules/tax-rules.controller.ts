import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { TaxRulesService } from './tax-rules.service';
import { CreateTaxRuleDto } from './dto/create-tax-rule.dto';
import { UpdateTaxRuleDto } from './dto/update-tax-rule.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('tax-rules')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@Controller('tax-rules')
export class TaxRulesController {
  constructor(private readonly service: TaxRulesService) {}

  @Get()
  @ApiOperation({ summary: 'Lister les règles de taxation' })
  @ApiQuery({ name: 'active', required: false, type: Boolean })
  findAll(@Query('active') active?: string) {
    return this.service.findAll(active === 'true');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'une règle' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Créer une règle (admin)' })
  create(@Body() dto: CreateTaxRuleDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier une règle (admin)' })
  update(@Param('id') id: string, @Body() dto: UpdateTaxRuleDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Désactiver une règle (admin)' })
  deactivate(@Param('id') id: string) {
    return this.service.deactivate(id);
  }
}
