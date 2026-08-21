import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ParcelReceptionsService } from './parcel-receptions.service';
import { CreateParcelReceptionDto } from './dto/create-parcel-reception.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('parcel-receptions')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@Controller('parcel-receptions')
export class ParcelReceptionsController {
  constructor(private readonly service: ParcelReceptionsService) {}

  @Post()
  @ApiOperation({ summary: 'Enregistrer un colis à la réception (agent)' })
  create(
    @Body() dto: CreateParcelReceptionDto,
    @CurrentUser() user: any,
  ) {
    return this.service.create(dto, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les réceptions (agent)' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'une réception (agent)' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
