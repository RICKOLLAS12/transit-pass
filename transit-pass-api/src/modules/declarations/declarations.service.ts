import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { DeclarationNumberService } from './declaration-number.service';
import { TaxEngineService } from './tax-engine.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateDeclarationDto } from './dto/create-declaration.dto';
import { UpdateDeclarationStatusDto } from './dto/update-declaration-status.dto';
import { DeclarationStatus, DeclarationType } from '@prisma/client';

@Injectable()
export class DeclarationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly declarationNumber: DeclarationNumberService,
    private readonly taxEngine: TaxEngineService,
    private readonly notifications: NotificationsService,
  ) {}

  // ── Public: submit declaration ───────────────────────────────────────────

  async create(dto: CreateDeclarationDto) {
    const declarationNumber = await this.declarationNumber.generate();

    // Check if a ParcelReception already exists for this tracking number
    type ParcelReceptionRecord = Awaited<
      ReturnType<typeof this.prisma.parcelReception.findFirst>
    >;
    let parcelReception: ParcelReceptionRecord = null;
    if (dto.trackingNumber) {
      parcelReception = await this.prisma.parcelReception.findFirst({
        where: { trackingNumber: dto.trackingNumber, declarationId: null },
      });
    }

    const isVoyageur = dto.type === DeclarationType.VOYAGEUR;
    const hasExistingParcel = !!parcelReception;

    let initialStatus: DeclarationStatus;
    if (isVoyageur) {
      initialStatus = DeclarationStatus.SUBMITTED;
    } else if (hasExistingParcel) {
      initialStatus = DeclarationStatus.UNDER_EXAMINATION;
    } else {
      initialStatus = DeclarationStatus.AWAITING_PARCEL;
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

    // Link parcel reception if found
    if (hasExistingParcel) {
      await this.prisma.parcelReception.update({
        where: { id: parcelReception!.id },
        data: { declarationId: declaration.id },
      });
    }

    // Log event
    await this.logEvent(declaration.id, 'DECLARATION_SUBMITTED', {
      declarationNumber,
      type: dto.type,
    });

    // VOYAGEUR: auto-calculate taxes → move to PENDING_PAYMENT
    if (isVoyageur) {
      await this.taxEngine.applyRules(declaration.id);
      await this.prisma.declaration.update({
        where: { id: declaration.id },
        data: { status: DeclarationStatus.PENDING_PAYMENT },
      });
      await this.logEvent(declaration.id, 'TAXES_AUTO_CALCULATED');
    }

    // COLIS/COMMERCIAL with existing parcel: log reception match
    if (hasExistingParcel) {
      await this.logEvent(declaration.id, 'PARCEL_MATCHED_ON_SUBMISSION', {
        parcelReceptionId: parcelReception!.id,
      });
    }

    // SMS de confirmation à la soumission
    const final = await this.findOne(declaration.id);
    const phone = dto.declarantPhone;
    if (phone) {
      if (isVoyageur) {
        const total = Number(final.totalAmount ?? 0).toLocaleString('fr-CG');
        await this.notifications.sendSms(
          declaration.id,
          phone,
          `TransitPass: Votre déclaration ${declarationNumber} a été enregistrée. Montant des taxes dû : ${total} XAF. Rendez-vous sur transitpass.cg ou au bureau de contrôle pour effectuer le paiement.`,
        );
      } else if (hasExistingParcel) {
        await this.notifications.sendSms(
          declaration.id,
          phone,
          `TransitPass: Votre déclaration ${declarationNumber} a été soumise. Votre colis a été identifié et est en cours d'examen. Vous serez notifié du montant à payer dès la fin de l'analyse.`,
        );
      } else {
        await this.notifications.sendSms(
          declaration.id,
          phone,
          `TransitPass: Votre déclaration ${declarationNumber} a été enregistrée. Nous attendons la réception de votre colis. Vous serez notifié dès son arrivée.`,
        );
      }
    }

    return final;
  }

  // ── Public: check by declaration number ─────────────────────────────────

  async checkByNumber(declarationNumber: string) {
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
      throw new NotFoundException(
        `Déclaration ${declarationNumber} introuvable`,
      );
    }

    return declaration;
  }

  // ── Agent: list declarations ─────────────────────────────────────────────

  async findAll(filters?: {
    channel?: string;
    status?: DeclarationStatus;
    type?: DeclarationType;
  }) {
    return this.prisma.declaration.findMany({
      where: {
        ...(filters?.channel && { entryChannel: filters.channel as any }),
        ...(filters?.status && { status: filters.status }),
        ...(filters?.type && { type: filters.type }),
      },
      include: { items: true, taxes: true, payment: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  // ── Agent: get full detail ───────────────────────────────────────────────

  async findOne(id: string) {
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

    if (!declaration) throw new NotFoundException('Déclaration introuvable');
    return declaration;
  }

  // ── Agent: update status ─────────────────────────────────────────────────

  async updateStatus(id: string, dto: UpdateDeclarationStatusDto) {
    await this.findOne(id);

    const updated = await this.prisma.declaration.update({
      where: { id },
      data: { status: dto.status },
    });

    await this.logEvent(id, 'STATUS_UPDATED', { status: dto.status });
    return updated;
  }

  // ── Agent: finalize examination (COLIS / COMMERCIAL) ────────────────────

  async examine(id: string, agentId: string) {
    const declaration = await this.findOne(id);

    if (declaration.type === DeclarationType.VOYAGEUR) {
      throw new BadRequestException(
        'Les déclarations VOYAGEUR sont taxées automatiquement',
      );
    }

    if (declaration.status !== DeclarationStatus.UNDER_EXAMINATION) {
      throw new BadRequestException(
        'La déclaration doit être en statut UNDER_EXAMINATION',
      );
    }

    // Compute totals from tax and fee lines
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
        status: DeclarationStatus.PENDING_PAYMENT,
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
      await this.notifications.sendSms(
        id,
        declaration.declarantPhone,
        `TransitPass: L'examen de votre déclaration ${declaration.declarationNumber} est terminé. Montant dû: ${total} XAF. Vérifiez le détail et payez en ligne sur transitpass.cg en renseignant votre numéro de déclaration, ou rendez-vous directement au bureau de contrôle pour finaliser sur place.`,
      );
    }

    return this.findOne(id);
  }

  // ── Internal: log event ──────────────────────────────────────────────────

  private async logEvent(
    declarationId: string,
    event: string,
    metadata?: Record<string, any>,
    performedById?: string,
  ) {
    await this.prisma.eventHistory.create({
      data: { declarationId, event, metadata, performedById },
    });
  }
}
