export declare enum WebhookStatus {
    SUCCESS = "SUCCESS",
    FAILED = "FAILED"
}
export declare class PaymentWebhookDto {
    paymentId: string;
    status: WebhookStatus;
    transactionRef: string;
}
