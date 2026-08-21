import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { EventHistoryService } from './event-history.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('event-history')
@Controller('declarations/:declarationId/history')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class EventHistoryController {
  constructor(private readonly service: EventHistoryService) {}

  @Get()
  @ApiOperation({ summary: 'Historique des événements d\'une déclaration (agent)' })
  getHistory(@Param('declarationId') declarationId: string) {
    return this.service.getByDeclaration(declarationId);
  }
}
