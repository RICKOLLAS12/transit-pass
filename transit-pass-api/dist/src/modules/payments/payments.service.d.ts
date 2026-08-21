import { PrismaService } from '../../prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { InitiatePaymentDto } from './dto/initiate-payment.dto';
import { PaymentWebhookDto } from './dto/payment-webhook.dto';
export declare class PaymentsService {
    private readonly prisma;
    private readonly notifications;
    constructor(prisma: PrismaService, notifications: NotificationsService);
    initiate(declarationId: string, dto: InitiatePaymentDto): Promise<{
        paymentId: string;
        transactionRef: string;
        amount: number;
        method: import("@prisma/client").$Enums.PaymentMethod;
        status: "COMPLETED";
    }>;
    handleWebhook(dto: PaymentWebhookDto): Promise<{
        message: string;
        declarationId?: undefined;
    } | {
        message: string;
        declarationId: string;
    }>;
    getByDeclaration(declarationId: string): Promise<{
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.PaymentStatus;
        declarationId: string;
        amount: import("@prisma/client/runtime/client").Decimal;
        method: import("@prisma/client").$Enums.PaymentMethod;
        transactionRef: string | null;
        paidAt: Date | null;
    }>;
    private generateInvoice;
    private logEvent;
}
