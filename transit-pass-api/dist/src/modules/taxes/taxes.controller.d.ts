import { TaxesService } from './taxes.service';
import { CreateTaxDto } from './dto/create-tax.dto';
export declare class TaxesController {
    private readonly service;
    constructor(service: TaxesService);
    findAll(declarationId: string): Promise<({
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
    create(declarationId: string, dto: CreateTaxDto, user: any): Promise<{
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
    remove(id: string, user: any): Promise<{
        deleted: boolean;
    }>;
}
