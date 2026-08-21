import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { InitiatePaymentDto } from './dto/initiate-payment.dto';
import { PaymentWebhookDto } from './dto/payment-webhook.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('payments')
@Controller()
export class PaymentsController {
  constructor(private readonly service: PaymentsService) {}

  // Public — initiate payment (user pays from the check page)
  @Post('declarations/:declarationId/payment')
  @ApiOperation({ summary: 'Initier un paiement (public)' })
  initiate(
    @Param('declarationId') declarationId: string,
    @Body() dto: InitiatePaymentDto,
  ) {
    return this.service.initiate(declarationId, dto);
  }

  // Public — webhook from payment provider
  @Post('payments/webhook')
  @ApiOperation({ summary: 'Webhook paiement provider (public)' })
  webhook(@Body() dto: PaymentWebhookDto) {
    return this.service.handleWebhook(dto);
  }

  // Agent — check payment status
  @Get('declarations/:declarationId/payment')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Statut du paiement (agent)' })
  getStatus(@Param('declarationId') declarationId: string) {
    return this.service.getByDeclaration(declarationId);
  }
}
