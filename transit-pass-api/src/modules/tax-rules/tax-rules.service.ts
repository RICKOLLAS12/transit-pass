import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { CreateTaxRuleDto } from './dto/create-tax-rule.dto';
import { UpdateTaxRuleDto } from './dto/update-tax-rule.dto';

const INCLUDE_CATEGORIES = {
  categories: {
    include: { category: { select: { id: true, value: true, label: true, group: true } } },
  },
};

@Injectable()
export class TaxRulesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTaxRuleDto) {
    const { categoryValues, ...rest } = dto;

    const rule = await this.prisma.taxRule.create({
      data: { ...rest, isActive: rest.isActive ?? true },
      include: INCLUDE_CATEGORIES,
    });

    if (categoryValues?.length) {
      await this.syncCategories(rule.id, categoryValues);
    }

    return this.prisma.taxRule.findUnique({ where: { id: rule.id }, include: INCLUDE_CATEGORIES });
  }

  async findAll(onlyActive = false) {
    return this.prisma.taxRule.findMany({
      where: onlyActive ? { isActive: true } : undefined,
      orderBy: { createdAt: 'asc' },
      include: INCLUDE_CATEGORIES,
    });
  }

  async findOne(id: string) {
    const rule = await this.prisma.taxRule.findUnique({ where: { id }, include: INCLUDE_CATEGORIES });
    if (!rule) throw new NotFoundException('Règle introuvable');
    return rule;
  }

  async update(id: string, dto: UpdateTaxRuleDto) {
    await this.findOne(id);
    const { categoryValues, ...rest } = dto as any;
    if (categoryValues) await this.syncCategories(id, categoryValues);
    return this.prisma.taxRule.update({ where: { id }, data: rest, include: INCLUDE_CATEGORIES });
  }

  async deactivate(id: string) {
    await this.findOne(id);
    return this.prisma.taxRule.update({
      where: { id },
      data: { isActive: false },
      include: INCLUDE_CATEGORIES,
    });
  }

  private async syncCategories(ruleId: string, categoryValues: string[]) {
    await this.prisma.taxRuleCategory.deleteMany({ where: { taxRuleId: ruleId } });
    const cats = await this.prisma.category.findMany({ where: { value: { in: categoryValues } } });
    await this.prisma.taxRuleCategory.createMany({
      data: cats.map(c => ({ taxRuleId: ruleId, categoryId: c.id })),
    });
  }
}
