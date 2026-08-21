import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class EventHistoryService {
  constructor(private readonly prisma: PrismaService) {}

  async getByDeclaration(declarationId: string) {
    const declaration = await this.prisma.declaration.findUnique({
      where: { id: declarationId },
      select: { id: true },
    });
    if (!declaration) throw new NotFoundException('Déclaration introuvable');

    return this.prisma.eventHistory.findMany({
      where: { declarationId },
      orderBy: { createdAt: 'asc' },
    });
  }
}
