export interface SmsPayload {
    to: string;
    message: string;
    from?: string;
}
export declare class SmsService {
    private readonly logger;
    private readonly apiUrl;
    private readonly apiKey;
    private readonly senderId;
    private readonly mode;
    send(payload: SmsPayload): Promise<void>;
    isValidPhoneNumber(phone: string): boolean;
    formatPhoneNumber(phone: string): string;
}
