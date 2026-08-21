import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { SmsService } from '../../common/services/sms.service';
import { NotificationStatus } from '@prisma/client';

@Injectable()
export class NotificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly sms: SmsService,
  ) {}

  // ── Send & persist ────────────────────────────────────────────────────────

  async sendSms(declarationId: string, recipient: string, message: string) {
    const notification = await this.prisma.notification.create({
      data: {
        declarationId,
        channel: 'SMS',
        recipient,
        message,
        status: NotificationStatus.PENDING,
      },
    });

    try {
      await this.sms.send({ to: recipient, message });
      await this.prisma.notification.update({
        where: { id: notification.id },
        data: { status: NotificationStatus.SENT, sentAt: new Date() },
      });
    } catch {
      await this.prisma.notification.update({
        where: { id: notification.id },
        data: { status: NotificationStatus.FAILED },
      });
    }
  }

  // ── Queries ───────────────────────────────────────────────────────────────

  async getByDeclaration(declarationId: string) {
    const declaration = await this.prisma.declaration.findUnique({
      where: { id: declarationId },
      select: { id: true },
    });
    if (!declaration) throw new NotFoundException('Déclaration introuvable');

    return this.prisma.notification.findMany({
      where: { declarationId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
