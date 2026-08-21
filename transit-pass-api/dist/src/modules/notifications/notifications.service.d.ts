import { PrismaService } from '../../prisma.service';
import { SmsService } from '../../common/services/sms.service';
export declare class NotificationsService {
    private readonly prisma;
    private readonly sms;
    constructor(prisma: PrismaService, sms: SmsService);
    sendSms(declarationId: string, recipient: string, message: string): Promise<void>;
    getByDeclaration(declarationId: string): Promise<{
        id: string;
        createdAt: Date;
        channel: import("@prisma/client").$Enums.NotificationChannel;
        status: import("@prisma/client").$Enums.NotificationStatus;
        declarationId: string;
        message: string;
        recipient: string;
        sentAt: Date | null;
    }[]>;
}
