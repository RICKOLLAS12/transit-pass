import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { CreateFeeDto } from './dto/create-fee.dto';

@Injectable()
export class FeesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(declarationId: string, dto: CreateFeeDto, agentId: string) {
    const declaration = await this.prisma.declaration.findUnique({
      where: { id: declarationId },
    });
    if (!declaration) throw new NotFoundException('Déclaration introuvable');

    const fee = await this.prisma.fee.create({
      data: {
        declarationId,
        type: dto.type,
        amount: dto.amount,
        description: dto.description,
        addedById: agentId,
      },
      include: { addedBy: { select: { id: true, fullName: true } } },
    });

    await this.updateDeclarationTotals(declarationId);
    await this.logEvent(declarationId, agentId, 'FEE_ADDED', {
      type: dto.type,
      amount: dto.amount,
    });

    return fee;
  }

  async findByDeclaration(declarationId: string) {
    const declaration = await this.prisma.declaration.findUnique({
      where: { id: declarationId },
    });
    if (!declaration) throw new NotFoundException('Déclaration introuvable');

    return this.prisma.fee.findMany({
      where: { declarationId },
      include: { addedBy: { select: { id: true, fullName: true } } },
      orderBy: { createdAt: 'asc' },
    });
  }

  async remove(id: string, agentId: string) {
    const fee = await this.prisma.fee.findUnique({ where: { id } });
    if (!fee) throw new NotFoundException('Frais introuvable');

    await this.prisma.fee.delete({ where: { id } });
    await this.updateDeclarationTotals(fee.declarationId);
    await this.logEvent(fee.declarationId, agentId, 'FEE_REMOVED', { feeId: id });

    return { deleted: true };
  }

  // ── Helpers ──────────────────────────────────────────────────────────────

  private async updateDeclarationTotals(declarationId: string) {
    const taxes = await this.prisma.tax.findMany({ where: { declarationId } });
    const fees  = await this.prisma.fee.findMany({ where: { declarationId } });

    const totalTaxes     = taxes.reduce((s, t) => s + Number(t.amount), 0);
    const totalFees      = fees.reduce((s, f) => s + Number(f.amount), 0);
    const totalPenalties = taxes
      .filter((t) => t.taxType === 'PENALTY')
      .reduce((s, t) => s + Number(t.amount), 0);

    await this.prisma.declaration.update({
      where: { id: declarationId },
      data: {
        totalTaxes,
        totalFees,
        totalPenalties,
        totalAmount: totalTaxes + totalFees,
      },
    });
  }

  private async logEvent(
    declarationId: string,
    performedById: string,
    event: string,
    metadata?: Record<string, any>,
  ) {
    await this.prisma.eventHistory.create({
      data: { declarationId, event, performedById, metadata },
    });
  }
}
