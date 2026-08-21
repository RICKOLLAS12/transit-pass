import { PrismaService } from '../../prisma.service';
export declare class EventHistoryService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getByDeclaration(declarationId: string): Promise<{
        id: string;
        createdAt: Date;
        description: string | null;
        declarationId: string;
        event: string;
        performedById: string | null;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
    }[]>;
}
