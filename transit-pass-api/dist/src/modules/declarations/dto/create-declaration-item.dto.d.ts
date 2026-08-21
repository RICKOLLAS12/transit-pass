import { ItemUsage } from '@prisma/client';
export declare class CreateDeclarationItemDto {
    category: string;
    brand?: string;
    model?: string;
    imei?: string;
    serialNumber?: string;
    quantity?: number;
    declaredValue: number;
    currency?: string;
    usage: ItemUsage;
}
