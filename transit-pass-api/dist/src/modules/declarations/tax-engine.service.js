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
exports.TaxEngineService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
let TaxEngineService = class TaxEngineService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async applyRules(declarationId) {
        const declaration = await this.prisma.declaration.findUniqueOrThrow({
            where: { id: declarationId },
            include: { items: true },
        });
        const rules = await this.prisma.taxRule.findMany({
            where: { isActive: true },
            include: { categories: { select: { category: { select: { value: true } } } } },
        });
        const taxLines = [];
        const systemUserId = await this.getSystemUserId();
        for (const rule of rules) {
            const conditions = rule.conditions;
            if (!conditions)
                continue;
            const ruleCategories = rule.categories.map(c => c.category.value);
            if (conditions.scope === 'per_declaration') {
                if (!this.matchesDeclarationConditions(declaration, conditions))
                    continue;
                taxLines.push(this.buildTaxLine(declarationId, rule, null, systemUserId, Number(declaration.declaredValue)));
            }
            if (conditions.scope === 'per_item') {
                for (const item of declaration.items) {
                    if (!this.matchesItemConditions({ ...item, declaration }, conditions, ruleCategories))
                        continue;
                    taxLines.push(this.buildTaxLine(declarationId, rule, item, systemUserId));
                }
            }
        }
        if (taxLines.length === 0)
            return;
        await this.prisma.tax.createMany({ data: taxLines });
        const total = taxLines.reduce((sum, t) => sum + t.amount, 0);
        await this.prisma.declaration.update({
            where: { id: declarationId },
            data: {
                totalTaxes: total,
                totalAmount: total,
            },
        });
    }
    matchesDeclarationConditions(declaration, conditions) {
        if (conditions.entryChannels &&
            !conditions.entryChannels.includes(declaration.entryChannel)) {
            return false;
        }
        return true;
    }
    matchesItemConditions(item, conditions, ruleCategories) {
        if (ruleCategories.length > 0 && !ruleCategories.includes(item.category.toLowerCase())) {
            return false;
        }
        if (conditions.requiresImei && !item.imei) {
            return false;
        }
        if (conditions.usages && !conditions.usages.includes(item.usage)) {
            return false;
        }
        if (conditions.entryChannels &&
            !conditions.entryChannels.includes(item.declaration.entryChannel)) {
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
    buildTaxLine(declarationId, rule, item, addedById, declarationValue) {
        const baseValue = item ? Number(item.declaredValue) : declarationValue;
        const amount = rule.calculationMode === 'FIXED'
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
    async getSystemUserId() {
        const system = await this.prisma.user.findFirst({
            where: { email: 'system@transitpass.cg' },
        });
        if (!system)
            throw new Error('System user not found. Run the seed first.');
        return system.id;
    }
};
exports.TaxEngineService = TaxEngineService;
exports.TaxEngineService = TaxEngineService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TaxEngineService);
//# sourceMappingURL=tax-engine.service.js.map