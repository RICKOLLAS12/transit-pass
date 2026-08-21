import { DocumentsService } from './documents.service';
import { UploadDocumentDto } from './dto/upload-document.dto';
export declare class DocumentsController {
    private readonly service;
    constructor(service: DocumentsService);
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
