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
exports.FeesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
let FeesService = class FeesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(declarationId, dto, agentId) {
        const declaration = await this.prisma.declaration.findUnique({
            where: { id: declarationId },
        });
        if (!declaration)
            throw new common_1.NotFoundException('Déclaration introuvable');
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
    async findByDeclaration(declarationId) {
        const declaration = await this.prisma.declaration.findUnique({
            where: { id: declarationId },
        });
        if (!declaration)
            throw new common_1.NotFoundException('Déclaration introuvable');
        return this.prisma.fee.findMany({
            where: { declarationId },
            include: { addedBy: { select: { id: true, fullName: true } } },
            orderBy: { createdAt: 'asc' },
        });
    }
    async remove(id, agentId) {
        const fee = await this.prisma.fee.findUnique({ where: { id } });
        if (!fee)
            throw new common_1.NotFoundException('Frais introuvable');
        await this.prisma.fee.delete({ where: { id } });
        await this.updateDeclarationTotals(fee.declarationId);
        await this.logEvent(fee.declarationId, agentId, 'FEE_REMOVED', { feeId: id });
        return { deleted: true };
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
    async logEvent(declarationId, performedById, event, metadata) {
        await this.prisma.eventHistory.create({
            data: { declarationId, event, performedById, metadata },
        });
    }
};
exports.FeesService = FeesService;
exports.FeesService = FeesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FeesService);
//# sourceMappingURL=fees.service.js.map