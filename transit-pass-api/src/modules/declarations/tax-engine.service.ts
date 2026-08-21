import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import {
  Declaration,
  DeclarationItem,
  TaxRule,
  EntryChannel,
  ItemUsage,
} from '@prisma/client';

type ItemWithDeclaration = DeclarationItem & {
  declaration: Pick<Declaration, 'entryChannel'>;
};

type RuleWithCategories = TaxRule & {
  categories: { category: { value: string } }[];
};

type RuleConditions = {
  scope: 'per_item' | 'per_declaration';
  requiresImei?: boolean;
  entryChannels?: EntryChannel[];
  usages?: ItemUsage[];
  minValue?: number;
  maxValue?: number;
};

@Injectable()
export class TaxEngineService {
  constructor(private readonly prisma: PrismaService) {}

  async applyRules(declarationId: string): Promise<void> {
    const declaration = await this.prisma.declaration.findUniqueOrThrow({
      where: { id: declarationId },
      include: { items: true },
    });

    const rules = await this.prisma.taxRule.findMany({
      where: { isActive: true },
      include: { categories: { select: { category: { select: { value: true } } } } },
    });

    const taxLines: {
      declarationId: string;
      ruleId: string;
      name: string;
      taxType: any;
      calculationMode: any;
      baseValue?: number;
      rate?: number;
      amount: number;
      addedById: string;
    }[] = [];

    // System user id for auto-generated taxes (seed must create one)
    const systemUserId = await this.getSystemUserId();

    for (const rule of rules as RuleWithCategories[]) {
      const conditions = rule.conditions as RuleConditions | null;
      if (!conditions) continue;

      const ruleCategories = rule.categories.map(c => c.category.value);

      if (conditions.scope === 'per_declaration') {
        if (!this.matchesDeclarationConditions(declaration, conditions)) continue;
        taxLines.push(
          this.buildTaxLine(declarationId, rule, null, systemUserId, Number(declaration.declaredValue)),
        );
      }

      if (conditions.scope === 'per_item') {
        for (const item of declaration.items) {
          if (!this.matchesItemConditions({ ...item, declaration } as ItemWithDeclaration, conditions, ruleCategories)) continue;
          taxLines.push(this.buildTaxLine(declarationId, rule, item, systemUserId));
        }
      }
    }

    if (taxLines.length === 0) return;

    await this.prisma.tax.createMany({ data: taxLines });

    // Compute and store totals
    const total = taxLines.reduce((sum, t) => sum + t.amount, 0);
    await this.prisma.declaration.update({
      where: { id: declarationId },
      data: {
        totalTaxes: total,
        totalAmount: total,
      },
    });
  }

  // ── Condition matchers ───────────────────────────────────────────────────

  private matchesDeclarationConditions(
    declaration: Declaration,
    conditions: RuleConditions,
  ): boolean {
    if (
      conditions.entryChannels &&
      !conditions.entryChannels.includes(declaration.entryChannel)
    ) {
      return false;
    }
    return true;
  }

  private matchesItemConditions(
    item: ItemWithDeclaration,
    conditions: RuleConditions,
    ruleCategories: string[],
  ): boolean {
    if (ruleCategories.length > 0 && !ruleCategories.includes(item.category.toLowerCase())) {
      return false;
    }
    if (conditions.requiresImei && !item.imei) {
      return false;
    }
    if (conditions.usages && !conditions.usages.includes(item.usage)) {
      return false;
    }
    if (
      conditions.entryChannels &&
      !conditions.entryChannels.includes(item.declaration.entryChannel)
    ) {
      return false;
    }
    const value = Number(item.declaredValue);
    if (conditions.minValue !== undefined && value < conditions.minValue) {
      return false;
    }
    if (conditions.maxValue !== undefined && value > conditions.maxValue) {
      return false;
    }
    return true;
  }

  // ── Tax line builder ─────────────────────────────────────────────────────

  private buildTaxLine(
    declarationId: string,
    rule: TaxRule,
    item: DeclarationItem | null,
    addedById: string,
    declarationValue?: number,
  ) {
    const baseValue = item ? Number(item.declaredValue) : declarationValue;
    const amount =
      rule.calculationMode === 'FIXED'
        ? Number(rule.fixedAmount)
        : (baseValue ?? 0) * (Number(rule.rate) / 100);

    return {
      declarationId,
      ruleId: rule.id,
      name: rule.name,
      taxType: rule.taxType,
      calculationMode: rule.calculationMode,
      baseValue,
      rate: rule.rate ? Number(rule.rate) : undefined,
      amount,
      addedById,
    };
  }

  private async getSystemUserId(): Promise<string> {
    const system = await this.prisma.user.findFirst({
      where: { email: 'system@transitpass.cg' },
    });
    if (!system) throw new Error('System user not found. Run the seed first.');
    return system.id;
  }
}
