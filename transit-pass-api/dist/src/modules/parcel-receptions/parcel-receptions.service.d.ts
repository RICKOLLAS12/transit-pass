import { PrismaService } from '../../prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateParcelReceptionDto } from './dto/create-parcel-reception.dto';
export declare class ParcelReceptionsService {
    private readonly prisma;
    private readonly notifications;
    constructor(prisma: PrismaService, notifications: NotificationsService);
    create(dto: CreateParcelReceptionDto, agentId: string): Promise<{
        reception: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            declarationId: string | null;
            declaredValue: import("@prisma/client/runtime/client").Decimal | null;
            currency: string | null;
            trackingNumber: string;
            contentDescription: string | null;
            entryChannel: import("@prisma/client").$Enums.EntryChannel;
            countryOfOrigin: string;
            senderName: string | null;
            senderCity: string | null;
            recipientName: string | null;
            recipientCity: string | null;
            weight: import("@prisma/client/runtime/client").Decimal | null;
            warehouse: string | null;
            notes: string | null;
            photos: string[];
            registeredById: string;
        };
        matched: boolean;
        declarationId: string | null;
    }>;
    findAll(): Promise<({
        declaration: {
            id: string;
            status: import("@prisma/client").$Enums.DeclarationStatus;
            declarationNumber: string;
            declarantName: string;
            declarantPhone: string;
        } | null;
        registeredBy: {
            id: string;
            fullName: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        declarationId: string | null;
        declaredValue: import("@prisma/client/runtime/client").Decimal | null;
        currency: string | null;
        trackingNumber: string;
        contentDescription: string | null;
        entryChannel: import("@prisma/client").$Enums.EntryChannel;
        countryOfOrigin: string;
        senderName: string | null;
        senderCity: string | null;
        recipientName: string | null;
        recipientCity: string | null;
        weight: import("@prisma/client/runtime/client").Decimal | null;
        warehouse: string | null;
        notes: string | null;
        photos: string[];
        registeredById: string;
    })[]>;
    findOne(id: string): Promise<{
        declaration: ({
            taxes: {
                id: string;
                name: string;
                createdAt: Date;
                taxType: import("@prisma/client").$Enums.TaxType;
                calculationMode: import("@prisma/client").$Enums.CalculationMode;
                rate: import("@prisma/client/runtime/client").Decimal | null;
                declarationId: string;
                ruleId: string | null;
                baseValue: import("@prisma/client/runtime/client").Decimal | null;
                amount: import("@prisma/client/runtime/client").Decimal;
                addedById: string;
            }[];
            payment: {
                id: string;
                createdAt: Date;
                status: import("@prisma/client").$Enums.PaymentStatus;
                declarationId: string;
                amount: import("@prisma/client/runtime/client").Decimal;
                method: import("@prisma/client").$Enums.PaymentMethod;
                transactionRef: string | null;
                paidAt: Date | null;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.DeclarationStatus;
            updatedAt: Date;
            category: string | null;
            declaredValue: import("@prisma/client/runtime/client").Decimal | null;
            currency: string;
            declarationNumber: string;
            type: import("@prisma/client").$Enums.DeclarationType;
            declarantName: string;
            declarantPhone: string;
            declarantEmail: string | null;
            trackingNumber: string | null;
            contentDescription: string | null;
            entryChannel: import("@prisma/client").$Enums.EntryChannel;
            countryOfOrigin: string;
            approximateWeight: import("@prisma/client/runtime/client").Decimal | null;
            hasPriorDeclaration: boolean;
            examinedById: string | null;
            examinedAt: Date | null;
            totalTaxes: import("@prisma/client/runtime/client").Decimal | null;
            totalFees: import("@prisma/client/runtime/client").Decimal | null;
            totalPenalties: import("@prisma/client/runtime/client").Decimal | null;
            totalAmount: import("@prisma/client/runtime/client").Decimal | null;
        }) | null;
        registeredBy: {
            id: string;
            fullName: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        declarationId: string | null;
        declaredValue: import("@prisma/client/runtime/client").Decimal | null;
        currency: string | null;
        trackingNumber: string;
        contentDescription: string | null;
        entryChannel: import("@prisma/client").$Enums.EntryChannel;
        countryOfOrigin: string;
        senderName: string | null;
        senderCity: string | null;
        recipientName: string | null;
        recipientCity: string | null;
        weight: import("@prisma/client/runtime/client").Decimal | null;
        warehouse: string | null;
        notes: string | null;
        photos: string[];
        registeredById: string;
    }>;
}
