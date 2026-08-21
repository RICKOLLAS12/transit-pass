import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as path from 'path';
import * as fs from 'fs';
import { PrismaService } from '../../prisma.service';
import { UploadDocumentDto } from './dto/upload-document.dto';

@Injectable()
export class DocumentsService {
  private readonly uploadDir: string;

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {
    this.uploadDir = this.config.get<string>('upload.dir', './uploads');
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async upload(dto: UploadDocumentDto, file: Express.Multer.File) {
    if (!file) throw new BadRequestException('Fichier manquant');

    const declaration = await this.prisma.declaration.findUnique({
      where: { id: dto.declarationId },
      select: { id: true },
    });
    if (!declaration) throw new NotFoundException('Déclaration introuvable');

    const ext = path.extname(file.originalname);
    const filename = `${dto.declarationId}-${Date.now()}${ext}`;
    const filePath = path.join(this.uploadDir, filename);

    fs.writeFileSync(filePath, file.buffer);

    const fileUrl = `/uploads/${filename}`;

    return this.prisma.document.create({
      data: {
        declarationId: dto.declarationId,
        type: dto.type,
        fileUrl,
      },
    });
  }

  async getByDeclaration(declarationId: string) {
    const declaration = await this.prisma.declaration.findUnique({
      where: { id: declarationId },
      select: { id: true },
    });
    if (!declaration) throw new NotFoundException('Déclaration introuvable');

    return this.prisma.document.findMany({
      where: { declarationId },
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async remove(id: string) {
    const doc = await this.prisma.document.findUnique({ where: { id } });
    if (!doc) throw new NotFoundException('Document introuvable');

    const filePath = path.join(this.uploadDir, path.basename(doc.fileUrl));
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    return this.prisma.document.delete({ where: { id } });
  }
}
