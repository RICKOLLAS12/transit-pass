import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { InvoicesService } from './invoices.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('invoices')
@Controller()
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class InvoicesController {
  constructor(private readonly service: InvoicesService) {}

  @Get('declarations/:declarationId/invoice')
  @ApiOperation({ summary: 'Facture d\'une déclaration (agent)' })
  getByDeclaration(@Param('declarationId') declarationId: string) {
    return this.service.getByDeclaration(declarationId);
  }

  @Get('invoices/:invoiceNumber')
  @ApiOperation({ summary: 'Facture par numéro (agent)' })
  getByNumber(@Param('invoiceNumber') invoiceNumber: string) {
    return this.service.getByNumber(invoiceNumber);
  }
}
