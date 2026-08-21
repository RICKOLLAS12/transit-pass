import { PrismaService } from '../../prisma.service';
import { CreateTaxDto } from './dto/create-tax.dto';
export declare class TaxesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(declarationId: string, dto: CreateTaxDto, agentId: string): Promise<{
        rule: {
            id: string;
            name: string;
            createdAt: Date;
            isActive: boolean;
            description: string | null;
            taxType: import("@prisma/client").$Enums.TaxType;
            calculationMode: import("@prisma/client").$Enums.CalculationMode;
            fixedAmount: import("@prisma/client/runtime/client").Decimal | null;
            rate: import("@prisma/client/runtime/client").Decimal | null;
            conditions: import("@prisma/client/runtime/client").JsonValue | null;
        } | null;
        addedBy: {
            id: string;
            fullName: string;
        };
    } & {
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
    }>;
    findByDeclaration(declarationId: string): Promise<({
        rule: {
            id: string;
            name: string;
            createdAt: Date;
            isActive: boolean;
            description: string | null;
            taxType: import("@prisma/client").$Enums.TaxType;
            calculationMode: import("@prisma/client").$Enums.CalculationMode;
            fixedAmount: import("@prisma/client/runtime/client").Decimal | null;
            rate: import("@prisma/client/runtime/client").Decimal | null;
            conditions: import("@prisma/client/runtime/client").JsonValue | null;
        } | null;
        addedBy: {
            id: string;
            fullName: string;
        };
    } & {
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
    })[]>;
    remove(id: string, agentId: string): Promise<{
        deleted: boolean;
    }>;
    private resolveFromRule;
    private computeAmount;
    private updateDeclarationTotals;
    private assertDeclarationExists;
    private logEvent;
}
