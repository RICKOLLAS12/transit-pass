import { PrismaService } from '../../prisma.service';
export declare class DeclarationNumberService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    generate(): Promise<string>;
}
