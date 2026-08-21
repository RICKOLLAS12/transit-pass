import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { EntryChannel } from '@prisma/client';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary(channel: EntryChannel | null) {
    const channelFilter = channel ? { entryChannel: channel } : {};

    // ── Declaration counts by status ─────────────────────────────────────────
    const [
      submitted,
      awaitingParcel,
      underExamination,
      pendingPayment,
      paid,
      closed,
    ] = await Promise.all([
      this.prisma.declaration.count({ where: { ...channelFilter, status: 'SUBMITTED' } }),
      this.prisma.declaration.count({ where: { ...channelFilter, status: 'AWAITING_PARCEL' } }),
      this.prisma.declaration.count({ where: { ...channelFilter, status: 'UNDER_EXAMINATION' } }),
      this.prisma.declaration.count({ where: { ...channelFilter, status: 'PENDING_PAYMENT' } }),
      this.prisma.declaration.count({ where: { ...channelFilter, status: 'PAID' } }),
      this.prisma.declaration.count({ where: { ...channelFilter, status: 'CLOSED' } }),
    ]);

    // ── Declaration counts by type ────────────────────────────────────────────
    const [voyageur, colis, commercial] = await Promise.all([
      this.prisma.declaration.count({ where: { ...channelFilter, type: 'VOYAGEUR' } }),
      this.prisma.declaration.count({ where: { ...channelFilter, type: 'COLIS' } }),
      this.prisma.declaration.count({ where: { ...channelFilter, type: 'COMMERCIAL' } }),
    ]);

    // ── Revenue (PAID declarations) ───────────────────────────────────────────
    const revenueResult = await this.prisma.declaration.aggregate({
      where: { ...channelFilter, status: { in: ['PAID', 'CLOSED'] } },
      _sum: { totalAmount: true },
    });
    const totalRevenue = Number(revenueResult._sum.totalAmount ?? 0);

    // ── Unmatched parcel receptions (no declaration linked) ───────────────────
    const unmatchedParcels = await this.prisma.parcelReception.count({
      where: {
        declarationId: null,
        ...(channel ? { entryChannel: channel } : {}),
      },
    });

    // ── Recent declarations ───────────────────────────────────────────────────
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

    // ── Recent parcel receptions ──────────────────────────────────────────────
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
}
