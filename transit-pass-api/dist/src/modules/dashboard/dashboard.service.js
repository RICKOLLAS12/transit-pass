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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
let DashboardService = class DashboardService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSummary(channel) {
        const channelFilter = channel ? { entryChannel: channel } : {};
        const [submitted, awaitingParcel, underExamination, pendingPayment, paid, closed,] = await Promise.all([
            this.prisma.declaration.count({ where: { ...channelFilter, status: 'SUBMITTED' } }),
            this.prisma.declaration.count({ where: { ...channelFilter, status: 'AWAITING_PARCEL' } }),
            this.prisma.declaration.count({ where: { ...channelFilter, status: 'UNDER_EXAMINATION' } }),
            this.prisma.declaration.count({ where: { ...channelFilter, status: 'PENDING_PAYMENT' } }),
            this.prisma.declaration.count({ where: { ...channelFilter, status: 'PAID' } }),
            this.prisma.declaration.count({ where: { ...channelFilter, status: 'CLOSED' } }),
        ]);
        const [voyageur, colis, commercial] = await Promise.all([
            this.prisma.declaration.count({ where: { ...channelFilter, type: 'VOYAGEUR' } }),
            this.prisma.declaration.count({ where: { ...channelFilter, type: 'COLIS' } }),
            this.prisma.declaration.count({ where: { ...channelFilter, type: 'COMMERCIAL' } }),
        ]);
        const revenueResult = await this.prisma.declaration.aggregate({
            where: { ...channelFilter, status: { in: ['PAID', 'CLOSED'] } },
            _sum: { totalAmount: true },
        });
        const totalRevenue = Number(revenueResult._sum.totalAmount ?? 0);
        const unmatchedParcels = await this.prisma.parcelReception.count({
            where: {
                declarationId: null,
                ...(channel ? { entryChannel: channel } : {}),
            },
        });
        const recentDeclarations = await this.prisma.declaration.findMany({
            where: channelFilter,
            orderBy: { createdAt: 'desc' },
            take: 10,
            select: {
                id: true,
                declarationNumber: true,
                declarantName: true,
                type: true,
                status: true,
                entryChannel: true,
                totalAmount: true,
                createdAt: true,
            },
        });
        const recentReceptions = await this.prisma.parcelReception.findMany({
            where: channel ? { entryChannel: channel } : {},
            orderBy: { createdAt: 'desc' },
            take: 5,
            select: {
                id: true,
                trackingNumber: true,
                senderName: true,
                recipientName: true,
                entryChannel: true,
                declarationId: true,
                createdAt: true,
            },
        });
        return {
            channel: channel ?? 'ALL',
            declarations: {
                byStatus: {
                    submitted,
                    awaitingParcel,
                    underExamination,
                    pendingPayment,
                    paid,
                    closed,
                    total: submitted + awaitingParcel + underExamination + pendingPayment + paid + closed,
                },
                byType: { voyageur, colis, commercial },
            },
            revenue: {
                total: totalRevenue,
                currency: 'XAF',
            },
            parcels: {
                unmatched: unmatchedParcels,
            },
            recentDeclarations,
            recentReceptions,
        };
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map