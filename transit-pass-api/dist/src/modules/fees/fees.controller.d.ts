import { FeesService } from './fees.service';
import { CreateFeeDto } from './dto/create-fee.dto';
export declare class FeesController {
    private readonly service;
    constructor(service: FeesService);
    create(declarationId: string, dto: CreateFeeDto, user: any): Promise<{
        addedBy: {
            id: string;
            fullName: string;
        };
    } & {
        id: string;
        createdAt: Date;
        description: string | null;
        declarationId: string;
        type: string;
        amount: import("@prisma/client/runtime/client").Decimal;
        addedById: string;
    }>;
    findByDeclaration(declarationId: string): Promise<({
        addedBy: {
            id: string;
            fullName: string;
        };
    } & {
        id: string;
        createdAt: Date;
        description: string | null;
        declarationId: string;
        type: string;
        amount: import("@prisma/client/runtime/client").Decimal;
        addedById: string;
    })[]>;
    remove(id: string, user: any): Promise<{
        deleted: boolean;
    }>;
}
