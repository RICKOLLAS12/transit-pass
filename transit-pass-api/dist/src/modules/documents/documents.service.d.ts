import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma.service';
import { UploadDocumentDto } from './dto/upload-document.dto';
export declare class DocumentsService {
    private readonly prisma;
    private readonly config;
    private readonly uploadDir;
    constructor(prisma: PrismaService, config: ConfigService);
    upload(dto: UploadDocumentDto, file: Express.Multer.File): Promise<{
        id: string;
        declarationId: string;
        type: import("@prisma/client").$Enums.DocumentType;
        fileUrl: string;
        uploadedAt: Date;
    }>;
    getByDeclaration(declarationId: string): Promise<{
        id: string;
        declarationId: string;
        type: import("@prisma/client").$Enums.DocumentType;
        fileUrl: string;
        uploadedAt: Date;
    }[]>;
    remove(id: string): Promise<{
        id: string;
        declarationId: string;
        type: import("@prisma/client").$Enums.DocumentType;
        fileUrl: string;
        uploadedAt: Date;
    }>;
}
