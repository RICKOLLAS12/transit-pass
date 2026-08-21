import { EntryChannel } from '@prisma/client';
export declare class CreateParcelReceptionDto {
    trackingNumber: string;
    entryChannel: EntryChannel;
    countryOfOrigin: string;
    senderName?: string;
    senderCity?: string;
    recipientName?: string;
    recipientCity?: string;
    contentDescription?: string;
    declaredValue?: number;
    currency?: string;
    weight?: number;
    warehouse?: string;
    notes?: string;
    photos?: string[];
}
