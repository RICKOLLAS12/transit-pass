import { PrismaService } from '../../prisma.service';
import { EntryChannel } from '@prisma/client';
export declare class DashboardService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getSummary(channel: EntryChannel | null): Promise<{
        channel: string;
        declarations: {
            byStatus: {
                submitted: number;
                awaitingParcel: number;
                underExamination: number;
                pendingPayment: number;
                paid: number;
                closed: number;
                total: number;
            };
            byType: {
                voyageur: number;
                colis: number;
                commercial: number;
            };
        };
        revenue: {
            total: number;
            currency: string;
        };
        parcels: {
            unmatched: number;
        };
        recentDeclarations: {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.DeclarationStatus;
            declarationNumber: string;
            type: import("@prisma/client").$Enums.DeclarationType;
            declarantName: string;
            entryChannel: import("@prisma/client").$Enums.EntryChannel;
            totalAmount: import("@prisma/client/runtime/client").Decimal | null;
        }[];
        recentReceptions: {
            id: string;
            createdAt: Date;
            declarationId: string | null;
            trackingNumber: string;
            entryChannel: import("@prisma/client").$Enums.EntryChannel;
            senderName: string | null;
            recipientName: string | null;
        }[];
    }>;
}
