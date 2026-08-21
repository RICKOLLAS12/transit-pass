import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { CreateTaxDto } from './dto/create-tax.dto';

@Injectable()
export class TaxesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(declarationId: string, dto: CreateTaxDto, agentId: string) {
    const declaration = await this.assertDeclarationExists(declarationId);
    await this.resolveFromRule(dto);

    // For PERCENTAGE rules without an explicit baseValue, use the declaration's declared value
    if (dto.calculationMode === 'PERCENTAGE' && !dto.baseValue) {
      dto.baseValue = Number(declaration.declaredValue);
    }

    const amount = this.computeAmount(dto);

    const tax = await this.prisma.tax.create({
      data: {
        declarationId,
        ruleId: dto.ruleId,
        name: dto.name!,
        taxType: dto.taxType!,
        calculationMode: dto.calculationMode!,
        baseValue: dto.baseValue,
        rate: dto.rate,
        amount,
        addedById: agentId,
      },
      include: { rule: true, addedBy: { select: { id: true, fullName: true } } },
    });

    await this.updateDeclarationTotals(declarationId);
    await this.logEvent(declarationId, agentId, 'TAX_ADDED', {
      name: dto.name,
      taxType: dto.taxType,
      amount,
    });

    return tax;
  }

  async findByDeclaration(declarationId: string) {
    await this.assertDeclarationExists(declarationId);
    return this.prisma.tax.findMany({
      where: { declarationId },
      include: { rule: true, addedBy: { select: { id: true, fullName: true } } },
      orderBy: { createdAt: 'asc' },
    });
  }

  async remove(id: string, agentId: string) {
    const tax = await this.prisma.tax.findUnique({ where: { id } });
    if (!tax) throw new NotFoundException('Taxe introuvable');

    await this.prisma.tax.delete({ where: { id } });
    await this.updateDeclarationTotals(tax.declarationId);
    await this.logEvent(tax.declarationId, agentId, 'TAX_REMOVED', { taxId: id });

    return { deleted: true };
  }

  // ── Helpers ──────────────────────────────────────────────────────────────

  private async resolveFromRule(dto: CreateTaxDto): Promise<void> {
    if (dto.ruleId) {
      const rule = await this.prisma.taxRule.findUnique({ where: { id: dto.ruleId } });
      if (!rule) throw new NotFoundException('Règle fiscale introuvable');
      dto.calculationMode = rule.calculationMode;
      dto.rate   = rule.rate        ? Number(rule.rate)        : dto.rate;
      dto.amount = rule.fixedAmount ? Number(rule.fixedAmount) : dto.amount;
      if (!dto.name)    dto.name    = rule.name;
      if (!dto.taxType) dto.taxType = rule.taxType;
      return;
    }
    if (!dto.name)            throw new BadRequestException('name requis');
    if (!dto.taxType)         throw new BadRequestException('taxType requis');
    if (!dto.calculationMode) throw new BadRequestException('calculationMode requis');
  }

  private computeAmount(dto: CreateTaxDto): number {
    if (dto.calculationMode === 'FIXED') {
      if (dto.amount === undefined) {
        throw new BadRequestException('amount requis pour calculationMode FIXED');
      }
      return dto.amount;
    }
    if (!dto.rate || !dto.baseValue) {
      throw new BadRequestException('rate et baseValue requis pour calculationMode PERCENTAGE');
    }
    return dto.baseValue * (dto.rate / 100);
  }

  private async updateDeclarationTotals(declarationId: string) {
    const taxes = await this.prisma.tax.findMany({ where: { declarationId } });
    const fees  = await this.prisma.fee.findMany({ where: { declarationId } });

    const totalTaxes    = taxes.reduce((s, t) => s + Number(t.amount), 0);
    const totalFees     = fees.reduce((s, f) => s + Number(f.amount), 0);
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

  private async assertDeclarationExists(declarationId: string) {
    const declaration = await this.prisma.declaration.findUnique({
      where: { id: declarationId },
    });
    if (!declaration) throw new NotFoundException('Déclaration introuvable');
    return declaration;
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
