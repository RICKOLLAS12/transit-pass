import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private readonly service;
    constructor(service: NotificationsService);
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
