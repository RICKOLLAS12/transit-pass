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
exports.ParcelReceptionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const client_1 = require("@prisma/client");
let ParcelReceptionsService = class ParcelReceptionsService {
    prisma;
    notifications;
    constructor(prisma, notifications) {
        this.prisma = prisma;
        this.notifications = notifications;
    }
    async create(dto, agentId) {
        const declaration = await this.prisma.declaration.findFirst({
            where: {
                trackingNumber: dto.trackingNumber,
                parcelReception: null,
            },
        });
        const reception = await this.prisma.parcelReception.create({
            data: {
                trackingNumber: dto.trackingNumber,
                entryChannel: dto.entryChannel,
                countryOfOrigin: dto.countryOfOrigin,
                senderName: dto.senderName,
                senderCity: dto.senderCity,
                recipientName: dto.recipientName,
                recipientCity: dto.recipientCity,
                contentDescription: dto.contentDescription,
                declaredValue: dto.declaredValue,
                currency: dto.currency,
                weight: dto.weight,
                warehouse: dto.warehouse,
                notes: dto.notes,
                photos: dto.photos ?? [],
                registeredById: agentId,
                declarationId: declaration?.id ?? null,
            },
        });
        if (declaration) {
            await this.prisma.declaration.update({
                where: { id: declaration.id },
                data: {
                    status: client_1.DeclarationStatus.UNDER_EXAMINATION,
                    hasPriorDeclaration: true,
                },
            });
            await this.prisma.eventHistory.create({
                data: {
                    declarationId: declaration.id,
                    event: 'PARCEL_RECEIVED_UNDER_EXAMINATION',
                    performedById: agentId,
                    metadata: {
                        parcelReceptionId: reception.id,
                        trackingNumber: dto.trackingNumber,
                        warehouse: dto.warehouse,
                    },
                },
            });
            if (declaration.declarantPhone) {
                const warehouseInfo = dto.warehouse ? ` à l'entrepôt ${dto.warehouse}` : '';
                await this.notifications.sendSms(declaration.id, declaration.declarantPhone, `TransitPass: Votre colis (${dto.trackingNumber}) lié à la déclaration ${declaration.declarationNumber} a bien été réceptionné${warehouseInfo}. Il est en cours d'examen par nos agents. Vous serez notifié dès que le montant des taxes sera établi.`);
            }
        }
        return {
            reception,
            matched: !!declaration,
            declarationId: declaration?.id ?? null,
        };
    }
    async findAll() {
        return this.prisma.parcelReception.findMany({
            include: {
                registeredBy: { select: { id: true, fullName: true } },
                declaration: {
                    select: {
                        id: true,
                        declarationNumber: true,
                        status: true,
                        declarantName: true,
                        declarantPhone: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const reception = await this.prisma.parcelReception.findUnique({
            where: { id },
            include: {
                registeredBy: { select: { id: true, fullName: true } },
                declaration: {
                    include: {
                        taxes: true,
                        payment: true,
                    },
                },
            },
        });
        if (!reception)
            throw new common_1.NotFoundException('Réception introuvable');
        return reception;
    }
};
exports.ParcelReceptionsService = ParcelReceptionsService;
exports.ParcelReceptionsService = ParcelReceptionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], ParcelReceptionsService);
//# sourceMappingURL=parcel-receptions.service.js.map