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
exports.TaxesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
let TaxesService = class TaxesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(declarationId, dto, agentId) {
        const declaration = await this.assertDeclarationExists(declarationId);
        await this.resolveFromRule(dto);
        if (dto.calculationMode === 'PERCENTAGE' && !dto.baseValue) {
            dto.baseValue = Number(declaration.declaredValue);
        }
        const amount = this.computeAmount(dto);
        const tax = await this.prisma.tax.create({
            data: {
                declarationId,
                ruleId: dto.ruleId,
                name: dto.name,
                taxType: dto.taxType,
                calculationMode: dto.calculationMode,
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
    async findByDeclaration(declarationId) {
        await this.assertDeclarationExists(declarationId);
        return this.prisma.tax.findMany({
            where: { declarationId },
            include: { rule: true, addedBy: { select: { id: true, fullName: true } } },
            orderBy: { createdAt: 'asc' },
        });
    }
    async remove(id, agentId) {
        const tax = await this.prisma.tax.findUnique({ where: { id } });
        if (!tax)
            throw new common_1.NotFoundException('Taxe introuvable');
        await this.prisma.tax.delete({ where: { id } });
        await this.updateDeclarationTotals(tax.declarationId);
        await this.logEvent(tax.declarationId, agentId, 'TAX_REMOVED', { taxId: id });
        return { deleted: true };
    }
    async resolveFromRule(dto) {
        if (dto.ruleId) {
            const rule = await this.prisma.taxRule.findUnique({ where: { id: dto.ruleId } });
            if (!rule)
                throw new common_1.NotFoundException('Règle fiscale introuvable');
            dto.calculationMode = rule.calculationMode;
            dto.rate = rule.rate ? Number(rule.rate) : dto.rate;
            dto.amount = rule.fixedAmount ? Number(rule.fixedAmount) : dto.amount;
            if (!dto.name)
                dto.name = rule.name;
            if (!dto.taxType)
                dto.taxType = rule.taxType;
            return;
        }
        if (!dto.name)
            throw new common_1.BadRequestException('name requis');
        if (!dto.taxType)
            throw new common_1.BadRequestException('taxType requis');
        if (!dto.calculationMode)
            throw new common_1.BadRequestException('calculationMode requis');
    }
    computeAmount(dto) {
        if (dto.calculationMode === 'FIXED') {
            if (dto.amount === undefined) {
                throw new common_1.BadRequestException('amount requis pour calculationMode FIXED');
            }
            return dto.amount;
        }
        if (!dto.rate || !dto.baseValue) {
            throw new common_1.BadRequestException('rate et baseValue requis pour calculationMode PERCENTAGE');
        }
        return dto.baseValue * (dto.rate / 100);
    }
    async updateDeclarationTotals(declarationId) {
        const taxes = await this.prisma.tax.findMany({ where: { declarationId } });
        const fees = await this.prisma.fee.findMany({ where: { declarationId } });
        const totalTaxes = taxes.reduce((s, t) => s + Number(t.amount), 0);
        const totalFees = fees.reduce((s, f) => s + Number(f.amount), 0);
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
    async assertDeclarationExists(declarationId) {
        const declaration = await this.prisma.declaration.findUnique({
            where: { id: declarationId },
        });
        if (!declaration)
            throw new common_1.NotFoundException('Déclaration introuvable');
        return declaration;
    }
    async logEvent(declarationId, performedById, event, metadata) {
        await this.prisma.eventHistory.create({
            data: { declarationId, event, performedById, metadata },
        });
    }
};
exports.TaxesService = TaxesService;
exports.TaxesService = TaxesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TaxesService);
//# sourceMappingURL=taxes.service.js.map