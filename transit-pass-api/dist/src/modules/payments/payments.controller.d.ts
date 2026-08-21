import { PaymentsService } from './payments.service';
import { InitiatePaymentDto } from './dto/initiate-payment.dto';
import { PaymentWebhookDto } from './dto/payment-webhook.dto';
export declare class PaymentsController {
    private readonly service;
    constructor(service: PaymentsService);
    initiate(declarationId: string, dto: InitiatePaymentDto): Promise<{
        paymentId: string;
        transactionRef: string;
        amount: number;
        method: import("@prisma/client").$Enums.PaymentMethod;
        status: "COMPLETED";
    }>;
    webhook(dto: PaymentWebhookDto): Promise<{
        message: string;
        declarationId?: undefined;
    } | {
        message: string;
        declarationId: string;
    }>;
    getStatus(declarationId: string): Promise<{
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.PaymentStatus;
        declarationId: string;
        amount: import("@prisma/client/runtime/client").Decimal;
        method: import("@prisma/client").$Enums.PaymentMethod;
        transactionRef: string | null;
        paidAt: Date | null;
    }>;
}
