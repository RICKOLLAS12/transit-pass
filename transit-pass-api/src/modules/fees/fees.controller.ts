import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { FeesService } from './fees.service';
import { CreateFeeDto } from './dto/create-fee.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('fees')
@Controller('declarations/:declarationId/fees')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class FeesController {
  constructor(private readonly service: FeesService) {}

  @Post()
  @ApiOperation({ summary: 'Ajouter des frais à une déclaration' })
  create(
    @Param('declarationId') declarationId: string,
    @Body() dto: CreateFeeDto,
    @CurrentUser() user: any,
  ) {
    return this.service.create(declarationId, dto, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Frais d\'une déclaration' })
  findByDeclaration(@Param('declarationId') declarationId: string) {
    return this.service.findByDeclaration(declarationId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer des frais' })
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.service.remove(id, user.id);
  }
}
