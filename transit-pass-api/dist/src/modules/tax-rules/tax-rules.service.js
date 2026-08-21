"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxRulesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
const INCLUDE_CATEGORIES = {
    categories: {
        include: { category: { select: { id: true, value: true, label: true, group: true } } },
    },
};
let TaxRulesService = class TaxRulesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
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
    async findOne(id) {
        const rule = await this.prisma.taxRule.findUnique({ where: { id }, include: INCLUDE_CATEGORIES });
        if (!rule)
            throw new common_1.NotFoundException('Règle introuvable');
        return rule;
    }
    async update(id, dto) {
        await this.findOne(id);
        const { categoryValues, ...rest } = dto;
        if (categoryValues)
            await this.syncCategories(id, categoryValues);
        return this.prisma.taxRule.update({ where: { id }, data: rest, include: INCLUDE_CATEGORIES });
    }
    async deactivate(id) {
        await this.findOne(id);
        return this.prisma.taxRule.update({
            where: { id },
            data: { isActive: false },
            include: INCLUDE_CATEGORIES,
        });
    }
    async syncCategories(ruleId, categoryValues) {
        await this.prisma.taxRuleCategory.deleteMany({ where: { taxRuleId: ruleId } });
        const cats = await this.prisma.category.findMany({ where: { value: { in: categoryValues } } });
        await this.prisma.taxRuleCategory.createMany({
            data: cats.map(c => ({ taxRuleId: ruleId, categoryId: c.id })),
        });
    }
};
exports.TaxRulesService = TaxRulesService;
exports.TaxRulesService = TaxRulesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TaxRulesService);
//# sourceMappingURL=tax-rules.service.js.map