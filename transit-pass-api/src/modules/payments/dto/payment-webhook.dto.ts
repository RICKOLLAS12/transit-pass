import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum WebhookStatus {
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}

export class PaymentWebhookDto {
  @ApiProperty({ example: 'TRP-PAY-REF-00001', description: 'Référence interne du paiement' })
  @IsString()
  @IsNotEmpty()
  paymentId: string;

  @ApiProperty({ enum: WebhookStatus })
  @IsEnum(WebhookStatus)
  status: WebhookStatus;

  @ApiProperty({ example: 'MM-TXN-ABC123', description: 'Référence de transaction du provider' })
  @IsString()
  @IsNotEmpty()
  transactionRef: string;
}
