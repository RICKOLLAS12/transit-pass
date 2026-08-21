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
exports.EventHistoryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
let EventHistoryService = class EventHistoryService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getByDeclaration(declarationId) {
        const declaration = await this.prisma.declaration.findUnique({
            where: { id: declarationId },
            select: { id: true },
        });
        if (!declaration)
            throw new common_1.NotFoundException('Déclaration introuvable');
        return this.prisma.eventHistory.findMany({
            where: { declarationId },
            orderBy: { createdAt: 'asc' },
        });
    }
};
exports.EventHistoryService = EventHistoryService;
exports.EventHistoryService = EventHistoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EventHistoryService);
//# sourceMappingURL=event-history.service.js.map