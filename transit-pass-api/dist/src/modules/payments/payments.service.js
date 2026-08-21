"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const payment_webhook_dto_1 = require("./dto/payment-webhook.dto");
const client_1 = require("@prisma/client");
let PaymentsService = class PaymentsService {
    prisma;
    notifications;
    constructor(prisma, notifications) {
        this.prisma = prisma;
        this.notifications = notifications;
    }
    async initiate(declarationId, dto) {
        const declaration = await this.prisma.declaration.findUnique({
            where: { id: declarationId },
            include: { payment: true },
        });
        if (!declaration)
            throw new common_1.NotFoundException('Déclaration introuvable');
        if (declaration.status !== client_1.DeclarationStatus.PENDING_PAYMENT) {
            throw new common_1.BadRequestException('La déclaration doit être en statut PENDING_PAYMENT pour initier un paiement');
        }
        if (declaration.payment) {
            if (declaration.payment.status === client_1.PaymentStatus.COMPLETED) {
                throw new common_1.BadRequestException('Cette déclaration a déjà été payée');
            }
            await this.prisma.payment.delete({ where: { id: declaration.payment.id } });
        }
        const amount = Number(declaration.totalAmount);
        if (!amount || amount <= 0) {
            throw new common_1.BadRequestException('Montant total invalide sur la déclaration');
        }
        const transactionRef = `SIM-${Date.now()}`;
        const payment = await this.prisma.payment.create({
            data: {
                declarationId,
                amount,
                method: dto.method,
                status: client_1.PaymentStatus.COMPLETED,
                transactionRef,
                paidAt: new Date(),
            },
        });
        await this.prisma.declaration.update({
            where: { id: declarationId },
            data: { status: client_1.DeclarationStatus.PAID },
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
        const phone = dto.phone ?? declaration.declarantPhone;
        const operator = dto.operator ?? 'Mobile Money';
        await this.notifications.sendSms(declarationId, phone, `TransitPass: Paiement confirme ! Votre declaration ${declaration.declarationNumber} a ete reglée. Montant : ${amount.toLocaleString('fr-CG')} XAF via ${operator}. Ref : ${transactionRef}. Merci.`);
        return {
            paymentId: payment.id,
            transactionRef,
            amount,
            method: dto.method,
            status: client_1.PaymentStatus.COMPLETED,
        };
    }
    async handleWebhook(dto) {
        const payment = await this.prisma.payment.findUnique({
            where: { id: dto.paymentId },
        });
        if (!payment)
            throw new common_1.NotFoundException('Paiement introuvable');
        if (payment.status === client_1.PaymentStatus.COMPLETED) {
            return { message: 'Paiement déjà confirmé' };
        }
        if (dto.status === payment_webhook_dto_1.WebhookStatus.SUCCESS) {
            await this.prisma.payment.update({
                where: { id: payment.id },
                data: {
                    status: client_1.PaymentStatus.COMPLETED,
                    transactionRef: dto.transactionRef,
                    paidAt: new Date(),
                },
            });
            await this.prisma.declaration.update({
                where: { id: payment.declarationId },
                data: { status: client_1.DeclarationStatus.PAID },
            });
            await this.generateInvoice(payment.declarationId);
            await this.logEvent(payment.declarationId, 'PAYMENT_CONFIRMED', {
                transactionRef: dto.transactionRef,
                amount: Number(payment.amount),
            });
            return { message: 'Paiement confirmé', declarationId: payment.declarationId };
        }
        await this.prisma.payment.update({
            where: { id: payment.id },
            data: { status: client_1.PaymentStatus.FAILED },
        });
        await this.logEvent(payment.declarationId, 'PAYMENT_FAILED', {
            transactionRef: dto.transactionRef,
        });
        return { message: 'Paiement échoué', declarationId: payment.declarationId };
    }
    async getByDeclaration(declarationId) {
        const payment = await this.prisma.payment.findUnique({
            where: { declarationId },
        });
        if (!payment)
            throw new common_1.NotFoundException('Aucun paiement pour cette déclaration');
        return payment;
    }
    async generateInvoice(declarationId) {
        const existing = await this.prisma.invoice.findUnique({ where: { declarationId } });
        if (existing)
            return;
        const taxes = await this.prisma.tax.findMany({ where: { declarationId } });
        const fees = await this.prisma.fee.findMany({ where: { declarationId } });
        const declaration = await this.prisma.declaration.findUniqueOrThrow({
            where: { id: declarationId },
        });
        const year = new Date().getFullYear();
        const count = await this.prisma.invoice.count();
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
    async logEvent(declarationId, event, metadata) {
        await this.prisma.eventHistory.create({
            data: { declarationId, event, metadata },
        });
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map