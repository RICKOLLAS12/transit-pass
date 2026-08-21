import { CalculationMode, TaxType } from '@prisma/client';
export declare class CreateTaxDto {
    name?: string;
    taxType?: TaxType;
    calculationMode?: CalculationMode;
    baseValue?: number;
    rate?: number;
    amount?: number;
    ruleId?: string;
}
