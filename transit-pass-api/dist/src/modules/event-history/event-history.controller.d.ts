import { EventHistoryService } from './event-history.service';
export declare class EventHistoryController {
    private readonly service;
    constructor(service: EventHistoryService);
    getHistory(declarationId: string): Promise<{
        id: string;
        createdAt: Date;
        description: string | null;
        declarationId: string;
        event: string;
        performedById: string | null;
        metadata: import("@prisma/client/runtime/client").JsonValue | null;
    }[]>;
}
