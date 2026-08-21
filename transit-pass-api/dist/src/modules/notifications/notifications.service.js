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
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
const sms_service_1 = require("../../common/services/sms.service");
const client_1 = require("@prisma/client");
let NotificationsService = class NotificationsService {
    prisma;
    sms;
    constructor(prisma, sms) {
        this.prisma = prisma;
        this.sms = sms;
    }
    async sendSms(declarationId, recipient, message) {
        const notification = await this.prisma.notification.create({
            data: {
                declarationId,
                channel: 'SMS',
                recipient,
                message,
                status: client_1.NotificationStatus.PENDING,
            },
        });
        try {
            await this.sms.send({ to: recipient, message });
            await this.prisma.notification.update({
                where: { id: notification.id },
                data: { status: client_1.NotificationStatus.SENT, sentAt: new Date() },
            });
        }
        catch {
            await this.prisma.notification.update({
                where: { id: notification.id },
                data: { status: client_1.NotificationStatus.FAILED },
            });
        }
    }
    async getByDeclaration(declarationId) {
        const declaration = await this.prisma.declaration.findUnique({
            where: { id: declarationId },
            select: { id: true },
        });
        if (!declaration)
            throw new common_1.NotFoundException('Déclaration introuvable');
        return this.prisma.notification.findMany({
            where: { declarationId },
            orderBy: { createdAt: 'desc' },
        });
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        sms_service_1.SmsService])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map