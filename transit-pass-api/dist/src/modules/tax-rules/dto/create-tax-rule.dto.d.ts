import { CalculationMode, TaxType } from '@prisma/client';
export declare class CreateTaxRuleDto {
    name: string;
    description?: string;
    taxType: TaxType;
    calculationMode: CalculationMode;
    fixedAmount?: number;
    rate?: number;
    conditions?: Record<string, any>;
    categoryValues?: string[];
    isActive?: boolean;
}
