import { PrismaService } from '../../prisma.service';
import { CreateTaxRuleDto } from './dto/create-tax-rule.dto';
import { UpdateTaxRuleDto } from './dto/update-tax-rule.dto';
export declare class TaxRulesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateTaxRuleDto): Promise<({
        categories: ({
            category: {
                id: string;
                value: string;
                label: string;
                group: string;
            };
        } & {
            taxRuleId: string;
            categoryId: string;
        })[];
    } & {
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
    }) | null>;
    findAll(onlyActive?: boolean): Promise<({
        categories: ({
            category: {
                id: string;
                value: string;
                label: string;
                group: string;
            };
        } & {
            taxRuleId: string;
            categoryId: string;
        })[];
    } & {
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
    })[]>;
    findOne(id: string): Promise<{
        categories: ({
            category: {
                id: string;
                value: string;
                label: string;
                group: string;
            };
        } & {
            taxRuleId: string;
            categoryId: string;
        })[];
    } & {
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
    }>;
    update(id: string, dto: UpdateTaxRuleDto): Promise<{
        categories: ({
            category: {
                id: string;
                value: string;
                label: string;
                group: string;
            };
        } & {
            taxRuleId: string;
            categoryId: string;
        })[];
    } & {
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
    }>;
    deactivate(id: string): Promise<{
        categories: ({
            category: {
                id: string;
                value: string;
                label: string;
                group: string;
            };
        } & {
            taxRuleId: string;
            categoryId: string;
        })[];
    } & {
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
    }>;
    private syncCategories;
}
