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
exports.DeclarationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
const declaration_number_service_1 = require("./declaration-number.service");
const tax_engine_service_1 = require("./tax-engine.service");
const notifications_service_1 = require("../notifications/notifications.service");
const client_1 = require("@prisma/client");
let DeclarationsService = class DeclarationsService {
    prisma;
    declarationNumber;
    taxEngine;
    notifications;
    constructor(prisma, declarationNumber, taxEngine, notifications) {
        this.prisma = prisma;
        this.declarationNumber = declarationNumber;
        this.taxEngine = taxEngine;
        this.notifications = notifications;
    }
    async create(dto) {
        const declarationNumber = await this.declarationNumber.generate();
        let parcelReception = null;
        if (dto.trackingNumber) {
            parcelReception = await this.prisma.parcelReception.findFirst({
                where: { trackingNumber: dto.trackingNumber, declarationId: null },
            });
        }
        const isVoyageur = dto.type === client_1.DeclarationType.VOYAGEUR;
        const hasExistingParcel = !!parcelReception;
        let initialStatus;
        if (isVoyageur) {
            initialStatus = client_1.DeclarationStatus.SUBMITTED;
        }
        else if (hasExistingParcel) {
            initialStatus = client_1.DeclarationStatus.UNDER_EXAMINATION;
        }
        else {
            initialStatus = client_1.DeclarationStatus.AWAITING_PARCEL;
        }
        const declaration = await this.prisma.declaration.create({
            data: {
                declarationNumber,
                type: dto.type,
                status: initialStatus,
                declarantName: dto.declarantName,
                declarantPhone: dto.declarantPhone,
                declarantEmail: dto.declarantEmail,
                trackingNumber: dto.trackingNumber,
                category: dto.category,
                contentDescription: dto.contentDescription,
                entryChannel: dto.entryChannel,
                countryOfOrigin: dto.countryOfOrigin,
                approximateWeight: dto.approximateWeight,
                declaredValue: dto.declaredValue,
                currency: dto.currency ?? 'USD',
                hasPriorDeclaration: !hasExistingParcel,
                items: isVoyageur && dto.items
                    ? {
                        create: dto.items.map((item) => ({
                            category: item.category,
                            brand: item.brand,
                            model: item.model,
                            imei: item.imei,
                            serialNumber: item.serialNumber,
                            quantity: item.quantity ?? 1,
                            declaredValue: item.declaredValue,
                            currency: item.currency ?? 'USD',
                            usage: item.usage,
                        })),
                    }
                    : undefined,
            },
            include: { items: true },
        });
        if (hasExistingParcel) {
            await this.prisma.parcelReception.update({
                where: { id: parcelReception.id },
                data: { declarationId: declaration.id },
            });
        }
        await this.logEvent(declaration.id, 'DECLARATION_SUBMITTED', {
            declarationNumber,
            type: dto.type,
        });
        if (isVoyageur) {
            await this.taxEngine.applyRules(declaration.id);
            await this.prisma.declaration.update({
                where: { id: declaration.id },
                data: { status: client_1.DeclarationStatus.PENDING_PAYMENT },
            });
            await this.logEvent(declaration.id, 'TAXES_AUTO_CALCULATED');
        }
        if (hasExistingParcel) {
            await this.logEvent(declaration.id, 'PARCEL_MATCHED_ON_SUBMISSION', {
                parcelReceptionId: parcelReception.id,
            });
        }
        const final = await this.findOne(declaration.id);
        const phone = dto.declarantPhone;
        if (phone) {
            if (isVoyageur) {
                const total = Number(final.totalAmount ?? 0).toLocaleString('fr-CG');
                await this.notifications.sendSms(declaration.id, phone, `TransitPass: Votre déclaration ${declarationNumber} a été enregistrée. Montant des taxes dû : ${total} XAF. Rendez-vous sur transitpass.cg ou au bureau de contrôle pour effectuer le paiement.`);
            }
            else if (hasExistingParcel) {
                await this.notifications.sendSms(declaration.id, phone, `TransitPass: Votre déclaration ${declarationNumber} a été soumise. Votre colis a été identifié et est en cours d'examen. Vous serez notifié du montant à payer dès la fin de l'analyse.`);
            }
            else {
                await this.notifications.sendSms(declaration.id, phone, `TransitPass: Votre déclaration ${declarationNumber} a été enregistrée. Nous attendons la réception de votre colis. Vous serez notifié dès son arrivée.`);
            }
        }
        return final;
    }
    async checkByNumber(declarationNumber) {
        const declaration = await this.prisma.declaration.findUnique({
            where: { declarationNumber },
            include: {
                items: true,
                taxes: true,
                payment: true,
                invoice: true,
                parcelReception: true,
            },
        });
        if (!declaration) {
            throw new common_1.NotFoundException(`Déclaration ${declarationNumber} introuvable`);
        }
        return declaration;
    }
    async findAll(filters) {
        return this.prisma.declaration.findMany({
            where: {
                ...(filters?.channel && { entryChannel: filters.channel }),
                ...(filters?.status && { status: filters.status }),
                ...(filters?.type && { type: filters.type }),
            },
            include: { items: true, taxes: true, payment: true },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const declaration = await this.prisma.declaration.findUnique({
            where: { id },
            include: {
                items: true,
                documents: true,
                taxes: { include: { rule: true, addedBy: { select: { id: true, fullName: true } } } },
                fees: { include: { addedBy: { select: { id: true, fullName: true } } } },
                payment: true,
                invoice: true,
                parcelReception: true,
                examinedBy: { select: { id: true, fullName: true } },
                eventHistory: {
                    orderBy: { createdAt: 'asc' },
                    include: { performedBy: { select: { id: true, fullName: true } } },
                },
            },
        });
        if (!declaration)
            throw new common_1.NotFoundException('Déclaration introuvable');
        return declaration;
    }
    async updateStatus(id, dto) {
        await this.findOne(id);
        const updated = await this.prisma.declaration.update({
            where: { id },
            data: { status: dto.status },
        });
        await this.logEvent(id, 'STATUS_UPDATED', { status: dto.status });
        return updated;
    }
    async examine(id, agentId) {
        const declaration = await this.findOne(id);
        if (declaration.type === client_1.DeclarationType.VOYAGEUR) {
            throw new common_1.BadRequestException('Les déclarations VOYAGEUR sont taxées automatiquement');
        }
        if (declaration.status !== client_1.DeclarationStatus.UNDER_EXAMINATION) {
            throw new common_1.BadRequestException('La déclaration doit être en statut UNDER_EXAMINATION');
        }
        const taxes = await this.prisma.tax.findMany({ where: { declarationId: id } });
        const fees = await this.prisma.fee.findMany({ where: { declarationId: id } });
        const totalTaxes = taxes.reduce((s, t) => s + Number(t.amount), 0);
        const totalFees = fees.reduce((s, f) => s + Number(f.amount), 0);
        const totalPenalties = taxes
            .filter((t) => t.taxType === 'PENALTY')
            .reduce((s, t) => s + Number(t.amount), 0);
        await this.prisma.declaration.update({
            where: { id },
            data: {
                status: client_1.DeclarationStatus.PENDING_PAYMENT,
                examinedById: agentId,
                examinedAt: new Date(),
                totalTaxes,
                totalFees,
                totalPenalties,
                totalAmount: totalTaxes + totalFees,
            },
        });
        await this.logEvent(id, 'EXAMINATION_COMPLETE', {
            agentId,
            totalTaxes,
            totalFees,
            totalAmount: totalTaxes + totalFees,
        });
        if (declaration.declarantPhone) {
            const total = (totalTaxes + totalFees).toLocaleString('fr-CG');
            await this.notifications.sendSms(id, declaration.declarantPhone, `TransitPass: L'examen de votre déclaration ${declaration.declarationNumber} est terminé. Montant dû: ${total} XAF. Vérifiez le détail et payez en ligne sur transitpass.cg en renseignant votre numéro de déclaration, ou rendez-vous directement au bureau de contrôle pour finaliser sur place.`);
        }
        return this.findOne(id);
    }
    async logEvent(declarationId, event, metadata, performedById) {
        await this.prisma.eventHistory.create({
            data: { declarationId, event, metadata, performedById },
        });
    }
};
exports.DeclarationsService = DeclarationsService;
exports.DeclarationsService = DeclarationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        declaration_number_service_1.DeclarationNumberService,
        tax_engine_service_1.TaxEngineService,
        notifications_service_1.NotificationsService])
], DeclarationsService);
//# sourceMappingURL=declarations.service.js.map