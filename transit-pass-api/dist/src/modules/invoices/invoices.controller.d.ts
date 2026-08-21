import { InvoicesService } from './invoices.service';
export declare class InvoicesController {
    private readonly service;
    constructor(service: InvoicesService);
    getByDeclaration(declarationId: string): Promise<{
        declaration: {
            status: import("@prisma/client").$Enums.DeclarationStatus;
            declarationNumber: string;
            type: import("@prisma/client").$Enums.DeclarationType;
            declarantName: string;
            declarantPhone: string;
            declarantEmail: string | null;
            entryChannel: import("@prisma/client").$Enums.EntryChannel;
            countryOfOrigin: string;
            totalAmount: import("@prisma/client/runtime/client").Decimal | null;
        };
    } & {
        id: string;
        declarationId: string;
        totalAmount: import("@prisma/client/runtime/client").Decimal;
        invoiceNumber: string;
        taxesSnapshot: import("@prisma/client/runtime/client").JsonValue;
        feesSnapshot: import("@prisma/client/runtime/client").JsonValue;
        generatedAt: Date;
    }>;
    getByNumber(invoiceNumber: string): Promise<{
        declaration: {
            status: import("@prisma/client").$Enums.DeclarationStatus;
            declarationNumber: string;
            type: import("@prisma/client").$Enums.DeclarationType;
            declarantName: string;
            declarantPhone: string;
            declarantEmail: string | null;
            entryChannel: import("@prisma/client").$Enums.EntryChannel;
            countryOfOrigin: string;
            totalAmount: import("@prisma/client/runtime/client").Decimal | null;
        };
    } & {
        id: string;
        declarationId: string;
        totalAmount: import("@prisma/client/runtime/client").Decimal;
        invoiceNumber: string;
        taxesSnapshot: import("@prisma/client/runtime/client").JsonValue;
        feesSnapshot: import("@prisma/client/runtime/client").JsonValue;
        generatedAt: Date;
    }>;
}
