import { PrismaService } from '../../prisma.service';
export declare class TaxEngineService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    applyRules(declarationId: string): Promise<void>;
    private matchesDeclarationConditions;
    private matchesItemConditions;
    private buildTaxLine;
    private getSystemUserId;
}
