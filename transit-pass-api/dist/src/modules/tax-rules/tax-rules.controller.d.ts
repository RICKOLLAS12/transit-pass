import { TaxRulesService } from './tax-rules.service';
import { CreateTaxRuleDto } from './dto/create-tax-rule.dto';
import { UpdateTaxRuleDto } from './dto/update-tax-rule.dto';
export declare class TaxRulesController {
    private readonly service;
    constructor(service: TaxRulesService);
    findAll(active?: string): Promise<({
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
}
