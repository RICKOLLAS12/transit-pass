import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { InitiatePaymentDto } from './dto/initiate-payment.dto';
import { PaymentWebhookDto, WebhookStatus } from './dto/payment-webhook.dto';
import { DeclarationStatus, PaymentStatus } from '@prisma/client';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  // ── Initiate payment ─────────────────────────────────────────────────────

  async initiate(declarationId: string, dto: InitiatePaymentDto) {
    const declaration = await this.prisma.declaration.findUnique({
      where: { id: declarationId },
      include: { payment: true },
    });

    if (!declaration) throw new NotFoundException('Déclaration introuvable');

    if (declaration.status !== DeclarationStatus.PENDING_PAYMENT) {
      throw new BadRequestException(
        'La déclaration doit être en statut PENDING_PAYMENT pour initier un paiement',
      );
    }

    if (declaration.payment) {
      if (declaration.payment.status === PaymentStatus.COMPLETED) {
        throw new BadRequestException('Cette déclaration a déjà été payée');
      }
      // Reset a previously failed payment
      await this.prisma.payment.delete({ where: { id: declaration.payment.id } });
    }

    const amount = Number(declaration.totalAmount);
    if (!amount || amount <= 0) {
      throw new BadRequestException('Montant total invalide sur la déclaration');
    }

    const transactionRef = `SIM-${Date.now()}`;

    const payment = await this.prisma.payment.create({
      data: {
        declarationId,
        amount,
        method: dto.method,
        status: PaymentStatus.COMPLETED,
        transactionRef,
        paidAt: new Date(),
      },
    });

    // Marquer la déclaration comme payée
    await this.prisma.declaration.update({
      where: { id: declarationId },
      data: { status: DeclarationStatus.PAID },
    });

    await this.generateInvoice(declarationId);

    await this.logEvent(declarationId, 'PAYMENT_CONFIRMED', {
      paymentId: payment.id,
      transactionRef,
      amount,
      method: dto.method,
      operator: dto.operator,
      phone: dto.phone,
    });

    // SMS de confirmation
    const phone = dto.phone ?? declaration.declarantPhone;
    const operator = dto.operator ?? 'Mobile Money';
    await this.notifications.sendSms(
      declarationId,
      phone,
      `TransitPass: Paiement confirme ! Votre declaration ${declaration.declarationNumber} a ete reglée. Montant : ${amount.toLocaleString('fr-CG')} XAF via ${operator}. Ref : ${transactionRef}. Merci.`,
    );

    return {
      paymentId: payment.id,
      transactionRef,
      amount,
      method: dto.method,
      status: PaymentStatus.COMPLETED,
    };
  }

  // ── Webhook: confirm or fail ─────────────────────────────────────────────

  async handleWebhook(dto: PaymentWebhookDto) {
    const payment = await this.prisma.payment.findUnique({
      where: { id: dto.paymentId },
    });

    if (!payment) throw new NotFoundException('Paiement introuvable');
    if (payment.status === PaymentStatus.COMPLETED) {
      return { message: 'Paiement déjà confirmé' };
    }

    if (dto.status === WebhookStatus.SUCCESS) {
      await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: PaymentStatus.COMPLETED,
          transactionRef: dto.transactionRef,
          paidAt: new Date(),
        },
      });

      await this.prisma.declaration.update({
        where: { id: payment.declarationId },
        data: { status: DeclarationStatus.PAID },
      });

      await this.generateInvoice(payment.declarationId);

      await this.logEvent(payment.declarationId, 'PAYMENT_CONFIRMED', {
        transactionRef: dto.transactionRef,
        amount: Number(payment.amount),
      });

      return { message: 'Paiement confirmé', declarationId: payment.declarationId };
    }

    // Payment failed
    await this.prisma.payment.update({
      where: { id: payment.id },
      data: { status: PaymentStatus.FAILED },
    });

    await this.logEvent(payment.declarationId, 'PAYMENT_FAILED', {
      transactionRef: dto.transactionRef,
    });

    return { message: 'Paiement échoué', declarationId: payment.declarationId };
  }

  // ── Get payment status ───────────────────────────────────────────────────

  async getByDeclaration(declarationId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { declarationId },
    });
    if (!payment) throw new NotFoundException('Aucun paiement pour cette déclaration');
    return payment;
  }

  // ── Generate invoice after payment ──────────────────────────────────────

  private async generateInvoice(declarationId: string) {
    const existing = await this.prisma.invoice.findUnique({ where: { declarationId } });
    if (existing) return;

    const taxes = await this.prisma.tax.findMany({ where: { declarationId } });
    const fees  = await this.prisma.fee.findMany({ where: { declarationId } });
    const declaration = await this.prisma.declaration.findUniqueOrThrow({
      where: { id: declarationId },
    });

    const year     = new Date().getFullYear();
    const count    = await this.prisma.invoice.count();
    const invoiceNumber = `INV-${year}-${String(count + 1).padStart(5, '0')}`;

    await this.prisma.invoice.create({
      data: {
        declarationId,
        invoiceNumber,
        taxesSnapshot: taxes,
        feesSnapshot: fees,
        totalAmount: Number(declaration.totalAmount),
      },
    });
  }

  // ── Helpers ──────────────────────────────────────────────────────────────

  private async logEvent(
    declarationId: string,
    event: string,
    metadata?: Record<string, any>,
  ) {
    await this.prisma.eventHistory.create({
      data: { declarationId, event, metadata },
    });
  }
}
