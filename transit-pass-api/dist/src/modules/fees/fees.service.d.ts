import { PrismaService } from '../../prisma.service';
import { CreateFeeDto } from './dto/create-fee.dto';
export declare class FeesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(declarationId: string, dto: CreateFeeDto, agentId: string): Promise<{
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
    remove(id: string, agentId: string): Promise<{
        deleted: boolean;
    }>;
    private updateDeclarationTotals;
    private logEvent;
}
