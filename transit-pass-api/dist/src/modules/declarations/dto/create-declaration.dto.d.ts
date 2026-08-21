import { DeclarationType, EntryChannel } from '@prisma/client';
import { CreateDeclarationItemDto } from './create-declaration-item.dto';
export declare class CreateDeclarationDto {
    type: DeclarationType;
    declarantName: string;
    declarantPhone: string;
    declarantEmail?: string;
    entryChannel: EntryChannel;
    countryOfOrigin: string;
    trackingNumber?: string;
    category?: string;
    contentDescription?: string;
    approximateWeight?: number;
    declaredValue?: number;
    currency?: string;
    items?: CreateDeclarationItemDto[];
}
