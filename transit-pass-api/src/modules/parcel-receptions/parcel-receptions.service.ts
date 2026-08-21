import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateParcelReceptionDto } from './dto/create-parcel-reception.dto';
import { DeclarationStatus } from '@prisma/client';

@Injectable()
export class ParcelReceptionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  async create(dto: CreateParcelReceptionDto, agentId: string) {
    // Check if a declaration exists for this tracking number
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

    // Match found — update declaration status and log
    if (declaration) {
      await this.prisma.declaration.update({
        where: { id: declaration.id },
        data: {
          status: DeclarationStatus.UNDER_EXAMINATION,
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
        await this.notifications.sendSms(
          declaration.id,
          declaration.declarantPhone,
          `TransitPass: Votre colis (${dto.trackingNumber}) lié à la déclaration ${declaration.declarationNumber} a bien été réceptionné${warehouseInfo}. Il est en cours d'examen par nos agents. Vous serez notifié dès que le montant des taxes sera établi.`,
        );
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

  async findOne(id: string) {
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

    if (!reception) throw new NotFoundException('Réception introuvable');
    return reception;
  }
}
