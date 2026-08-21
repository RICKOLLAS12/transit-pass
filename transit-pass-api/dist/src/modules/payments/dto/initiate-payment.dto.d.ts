import { PaymentMethod } from '@prisma/client';
export declare class InitiatePaymentDto {
    method: PaymentMethod;
    phone?: string;
    operator?: string;
}
