import { PrismaService } from '../../prisma.service';
import { DeclarationNumberService } from './declaration-number.service';
import { TaxEngineService } from './tax-engine.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateDeclarationDto } from './dto/create-declaration.dto';
import { UpdateDeclarationStatusDto } from './dto/update-declaration-status.dto';
import { DeclarationStatus, DeclarationType } from '@prisma/client';
export declare class DeclarationsService {
    private readonly prisma;
    private readonly declarationNumber;
    private readonly taxEngine;
    private readonly notifications;
    constructor(prisma: PrismaService, declarationNumber: DeclarationNumberService, taxEngine: TaxEngineService, notifications: NotificationsService);
    create(dto: CreateDeclarationDto): Promise<{
        eventHistory: ({
            performedBy: {
                id: string;
                fullName: string;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            description: string | null;
            declarationId: string;
            event: string;
            performedById: string | null;
            metadata: import("@prisma/client/runtime/client").JsonValue | null;
        })[];
        taxes: ({
            rule: {
                id: string;
                name: string;
                createdAt: Date;
                isActive: boolean;
                description: string | null;
                taxType: import("@prisma/client").$Enums.TaxType;
                calculationMode: import("@prisma/client").$Enums.CalculationMode;
                fixedAmount: import("@prisma/client/runtime/client").Decimal | null;
                rate: import("@prisma/client/runtime/client").Decimal | null;
                conditions: import("@prisma/client/runtime/client").JsonValue | null;
            } | null;
            addedBy: {
                id: string;
                fullName: string;
            };
        } & {
            id: string;
            name: string;
            createdAt: Date;
            taxType: import("@prisma/client").$Enums.TaxType;
            calculationMode: import("@prisma/client").$Enums.CalculationMode;
            rate: import("@prisma/client/runtime/client").Decimal | null;
            declarationId: string;
            ruleId: string | null;
            baseValue: import("@prisma/client/runtime/client").Decimal | null;
            amount: import("@prisma/client/runtime/client").Decimal;
            addedById: string;
        })[];
        parcelReception: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            declarationId: string | null;
            declaredValue: import("@prisma/client/runtime/client").Decimal | null;
            currency: string | null;
            trackingNumber: string;
            contentDescription: string | null;
            entryChannel: import("@prisma/client").$Enums.EntryChannel;
            countryOfOrigin: string;
            senderName: string | null;
            senderCity: string | null;
            recipientName: string | null;
            recipientCity: string | null;
            weight: import("@prisma/client/runtime/client").Decimal | null;
            warehouse: string | null;
            notes: string | null;
            photos: string[];
            registeredById: string;
        } | null;
        payment: {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.PaymentStatus;
            declarationId: string;
            amount: import("@prisma/client/runtime/client").Decimal;
            method: import("@prisma/client").$Enums.PaymentMethod;
            transactionRef: string | null;
            paidAt: Date | null;
        } | null;
        invoice: {
            id: string;
            declarationId: string;
            totalAmount: import("@prisma/client/runtime/client").Decimal;
            invoiceNumber: string;
            taxesSnapshot: import("@prisma/client/runtime/client").JsonValue;
            feesSnapshot: import("@prisma/client/runtime/client").JsonValue;
            generatedAt: Date;
        } | null;
        examinedBy: {
            id: string;
            fullName: string;
        } | null;
        items: {
            id: string;
            createdAt: Date;
            category: string;
            declarationId: string;
            brand: string | null;
            model: string | null;
            imei: string | null;
            serialNumber: string | null;
            quantity: number;
            declaredValue: import("@prisma/client/runtime/client").Decimal;
            currency: string;
            usage: import("@prisma/client").$Enums.ItemUsage;
        }[];
        documents: {
            id: string;
            declarationId: string;
            type: import("@prisma/client").$Enums.DocumentType;
            fileUrl: string;
            uploadedAt: Date;
        }[];
        fees: ({
            addedBy: {
                id: string;
                fullName: string;
            };
        } & {
            id: string;
            createdAt: Date;
            description: string | null;
            declarationId: string;
            type: string;
            amount: import("@prisma/client/runtime/client").Decimal;
            addedById: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.DeclarationStatus;
        updatedAt: Date;
        category: string | null;
        declaredValue: import("@prisma/client/runtime/client").Decimal | null;
        currency: string;
        declarationNumber: string;
        type: import("@prisma/client").$Enums.DeclarationType;
        declarantName: string;
        declarantPhone: string;
        declarantEmail: string | null;
        trackingNumber: string | null;
        contentDescription: string | null;
        entryChannel: import("@prisma/client").$Enums.EntryChannel;
        countryOfOrigin: string;
        approximateWeight: import("@prisma/client/runtime/client").Decimal | null;
        hasPriorDeclaration: boolean;
        examinedById: string | null;
        examinedAt: Date | null;
        totalTaxes: import("@prisma/client/runtime/client").Decimal | null;
        totalFees: import("@prisma/client/runtime/client").Decimal | null;
        totalPenalties: import("@prisma/client/runtime/client").Decimal | null;
        totalAmount: import("@prisma/client/runtime/client").Decimal | null;
    }>;
    checkByNumber(declarationNumber: string): Promise<{
        taxes: {
            id: string;
            name: string;
            createdAt: Date;
            taxType: import("@prisma/client").$Enums.TaxType;
            calculationMode: import("@prisma/client").$Enums.CalculationMode;
            rate: import("@prisma/client/runtime/client").Decimal | null;
            declarationId: string;
            ruleId: string | null;
            baseValue: import("@prisma/client/runtime/client").Decimal | null;
            amount: import("@prisma/client/runtime/client").Decimal;
            addedById: string;
        }[];
        parcelReception: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            declarationId: string | null;
            declaredValue: import("@prisma/client/runtime/client").Decimal | null;
            currency: string | null;
            trackingNumber: string;
            contentDescription: string | null;
            entryChannel: import("@prisma/client").$Enums.EntryChannel;
            countryOfOrigin: string;
            senderName: string | null;
            senderCity: string | null;
            recipientName: string | null;
            recipientCity: string | null;
            weight: import("@prisma/client/runtime/client").Decimal | null;
            warehouse: string | null;
            notes: string | null;
            photos: string[];
            registeredById: string;
        } | null;
        payment: {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.PaymentStatus;
            declarationId: string;
            amount: import("@prisma/client/runtime/client").Decimal;
            method: import("@prisma/client").$Enums.PaymentMethod;
            transactionRef: string | null;
            paidAt: Date | null;
        } | null;
        invoice: {
            id: string;
            declarationId: string;
            totalAmount: import("@prisma/client/runtime/client").Decimal;
            invoiceNumber: string;
            taxesSnapshot: import("@prisma/client/runtime/client").JsonValue;
            feesSnapshot: import("@prisma/client/runtime/client").JsonValue;
            generatedAt: Date;
        } | null;
        items: {
            id: string;
            createdAt: Date;
            category: string;
            declarationId: string;
            brand: string | null;
            model: string | null;
            imei: string | null;
            serialNumber: string | null;
            quantity: number;
            declaredValue: import("@prisma/client/runtime/client").Decimal;
            currency: string;
            usage: import("@prisma/client").$Enums.ItemUsage;
        }[];
    } & {
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.DeclarationStatus;
        updatedAt: Date;
        category: string | null;
        declaredValue: import("@prisma/client/runtime/client").Decimal | null;
        currency: string;
        declarationNumber: string;
        type: import("@prisma/client").$Enums.DeclarationType;
        declarantName: string;
        declarantPhone: string;
        declarantEmail: string | null;
        trackingNumber: string | null;
        contentDescription: string | null;
        entryChannel: import("@prisma/client").$Enums.EntryChannel;
        countryOfOrigin: string;
        approximateWeight: import("@prisma/client/runtime/client").Decimal | null;
        hasPriorDeclaration: boolean;
        examinedById: string | null;
        examinedAt: Date | null;
        totalTaxes: import("@prisma/client/runtime/client").Decimal | null;
        totalFees: import("@prisma/client/runtime/client").Decimal | null;
        totalPenalties: import("@prisma/client/runtime/client").Decimal | null;
        totalAmount: import("@prisma/client/runtime/client").Decimal | null;
    }>;
    findAll(filters?: {
        channel?: string;
        status?: DeclarationStatus;
        type?: DeclarationType;
    }): Promise<({
        taxes: {
            id: string;
            name: string;
            createdAt: Date;
            taxType: import("@prisma/client").$Enums.TaxType;
            calculationMode: import("@prisma/client").$Enums.CalculationMode;
            rate: import("@prisma/client/runtime/client").Decimal | null;
            declarationId: string;
            ruleId: string | null;
            baseValue: import("@prisma/client/runtime/client").Decimal | null;
            amount: import("@prisma/client/runtime/client").Decimal;
            addedById: string;
        }[];
        payment: {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.PaymentStatus;
            declarationId: string;
            amount: import("@prisma/client/runtime/client").Decimal;
            method: import("@prisma/client").$Enums.PaymentMethod;
            transactionRef: string | null;
            paidAt: Date | null;
        } | null;
        items: {
            id: string;
            createdAt: Date;
            category: string;
            declarationId: string;
            brand: string | null;
            model: string | null;
            imei: string | null;
            serialNumber: string | null;
            quantity: number;
            declaredValue: import("@prisma/client/runtime/client").Decimal;
            currency: string;
            usage: import("@prisma/client").$Enums.ItemUsage;
        }[];
    } & {
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.DeclarationStatus;
        updatedAt: Date;
        category: string | null;
        declaredValue: import("@prisma/client/runtime/client").Decimal | null;
        currency: string;
        declarationNumber: string;
        type: import("@prisma/client").$Enums.DeclarationType;
        declarantName: string;
        declarantPhone: string;
        declarantEmail: string | null;
        trackingNumber: string | null;
        contentDescription: string | null;
        entryChannel: import("@prisma/client").$Enums.EntryChannel;
        countryOfOrigin: string;
        approximateWeight: import("@prisma/client/runtime/client").Decimal | null;
        hasPriorDeclaration: boolean;
        examinedById: string | null;
        examinedAt: Date | null;
        totalTaxes: import("@prisma/client/runtime/client").Decimal | null;
        totalFees: import("@prisma/client/runtime/client").Decimal | null;
        totalPenalties: import("@prisma/client/runtime/client").Decimal | null;
        totalAmount: import("@prisma/client/runtime/client").Decimal | null;
    })[]>;
    findOne(id: string): Promise<{
        eventHistory: ({
            performedBy: {
                id: string;
                fullName: string;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            description: string | null;
            declarationId: string;
            event: string;
            performedById: string | null;
            metadata: import("@prisma/client/runtime/client").JsonValue | null;
        })[];
        taxes: ({
            rule: {
                id: string;
                name: string;
                createdAt: Date;
                isActive: boolean;
                description: string | null;
                taxType: import("@prisma/client").$Enums.TaxType;
                calculationMode: import("@prisma/client").$Enums.CalculationMode;
                fixedAmount: import("@prisma/client/runtime/client").Decimal | null;
                rate: import("@prisma/client/runtime/client").Decimal | null;
                conditions: import("@prisma/client/runtime/client").JsonValue | null;
            } | null;
            addedBy: {
                id: string;
                fullName: string;
            };
        } & {
            id: string;
            name: string;
            createdAt: Date;
            taxType: import("@prisma/client").$Enums.TaxType;
            calculationMode: import("@prisma/client").$Enums.CalculationMode;
            rate: import("@prisma/client/runtime/client").Decimal | null;
            declarationId: string;
            ruleId: string | null;
            baseValue: import("@prisma/client/runtime/client").Decimal | null;
            amount: import("@prisma/client/runtime/client").Decimal;
            addedById: string;
        })[];
        parcelReception: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            declarationId: string | null;
            declaredValue: import("@prisma/client/runtime/client").Decimal | null;
            currency: string | null;
            trackingNumber: string;
            contentDescription: string | null;
            entryChannel: import("@prisma/client").$Enums.EntryChannel;
            countryOfOrigin: string;
            senderName: string | null;
            senderCity: string | null;
            recipientName: string | null;
            recipientCity: string | null;
            weight: import("@prisma/client/runtime/client").Decimal | null;
            warehouse: string | null;
            notes: string | null;
            photos: string[];
            registeredById: string;
        } | null;
        payment: {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.PaymentStatus;
            declarationId: string;
            amount: import("@prisma/client/runtime/client").Decimal;
            method: import("@prisma/client").$Enums.PaymentMethod;
            transactionRef: string | null;
            paidAt: Date | null;
        } | null;
        invoice: {
            id: string;
            declarationId: string;
            totalAmount: import("@prisma/client/runtime/client").Decimal;
            invoiceNumber: string;
            taxesSnapshot: import("@prisma/client/runtime/client").JsonValue;
            feesSnapshot: import("@prisma/client/runtime/client").JsonValue;
            generatedAt: Date;
        } | null;
        examinedBy: {
            id: string;
            fullName: string;
        } | null;
        items: {
            id: string;
            createdAt: Date;
            category: string;
            declarationId: string;
            brand: string | null;
            model: string | null;
            imei: string | null;
            serialNumber: string | null;
            quantity: number;
            declaredValue: import("@prisma/client/runtime/client").Decimal;
            currency: string;
            usage: import("@prisma/client").$Enums.ItemUsage;
        }[];
        documents: {
            id: string;
            declarationId: string;
            type: import("@prisma/client").$Enums.DocumentType;
            fileUrl: string;
            uploadedAt: Date;
        }[];
        fees: ({
            addedBy: {
                id: string;
                fullName: string;
            };
        } & {
            id: string;
            createdAt: Date;
            description: string | null;
            declarationId: string;
            type: string;
            amount: import("@prisma/client/runtime/client").Decimal;
            addedById: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.DeclarationStatus;
        updatedAt: Date;
        category: string | null;
        declaredValue: import("@prisma/client/runtime/client").Decimal | null;
        currency: string;
        declarationNumber: string;
        type: import("@prisma/client").$Enums.DeclarationType;
        declarantName: string;
        declarantPhone: string;
        declarantEmail: string | null;
        trackingNumber: string | null;
        contentDescription: string | null;
        entryChannel: import("@prisma/client").$Enums.EntryChannel;
        countryOfOrigin: string;
        approximateWeight: import("@prisma/client/runtime/client").Decimal | null;
        hasPriorDeclaration: boolean;
        examinedById: string | null;
        examinedAt: Date | null;
        totalTaxes: import("@prisma/client/runtime/client").Decimal | null;
        totalFees: import("@prisma/client/runtime/client").Decimal | null;
        totalPenalties: import("@prisma/client/runtime/client").Decimal | null;
        totalAmount: import("@prisma/client/runtime/client").Decimal | null;
    }>;
    updateStatus(id: string, dto: UpdateDeclarationStatusDto): Promise<{
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.DeclarationStatus;
        updatedAt: Date;
        category: string | null;
        declaredValue: import("@prisma/client/runtime/client").Decimal | null;
        currency: string;
        declarationNumber: string;
        type: import("@prisma/client").$Enums.DeclarationType;
        declarantName: string;
        declarantPhone: string;
        declarantEmail: string | null;
        trackingNumber: string | null;
        contentDescription: string | null;
        entryChannel: import("@prisma/client").$Enums.EntryChannel;
        countryOfOrigin: string;
        approximateWeight: import("@prisma/client/runtime/client").Decimal | null;
        hasPriorDeclaration: boolean;
        examinedById: string | null;
        examinedAt: Date | null;
        totalTaxes: import("@prisma/client/runtime/client").Decimal | null;
        totalFees: import("@prisma/client/runtime/client").Decimal | null;
        totalPenalties: import("@prisma/client/runtime/client").Decimal | null;
        totalAmount: import("@prisma/client/runtime/client").Decimal | null;
    }>;
    examine(id: string, agentId: string): Promise<{
        eventHistory: ({
            performedBy: {
                id: string;
                fullName: string;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            description: string | null;
            declarationId: string;
            event: string;
            performedById: string | null;
            metadata: import("@prisma/client/runtime/client").JsonValue | null;
        })[];
        taxes: ({
            rule: {
                id: string;
                name: string;
                createdAt: Date;
                isActive: boolean;
                description: string | null;
                taxType: import("@prisma/client").$Enums.TaxType;
                calculationMode: import("@prisma/client").$Enums.CalculationMode;
                fixedAmount: import("@prisma/client/runtime/client").Decimal | null;
                rate: import("@prisma/client/runtime/client").Decimal | null;
                conditions: import("@prisma/client/runtime/client").JsonValue | null;
            } | null;
            addedBy: {
                id: string;
                fullName: string;
            };
        } & {
            id: string;
            name: string;
            createdAt: Date;
            taxType: import("@prisma/client").$Enums.TaxType;
            calculationMode: import("@prisma/client").$Enums.CalculationMode;
            rate: import("@prisma/client/runtime/client").Decimal | null;
            declarationId: string;
            ruleId: string | null;
            baseValue: import("@prisma/client/runtime/client").Decimal | null;
            amount: import("@prisma/client/runtime/client").Decimal;
            addedById: string;
        })[];
        parcelReception: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            declarationId: string | null;
            declaredValue: import("@prisma/client/runtime/client").Decimal | null;
            currency: string | null;
            trackingNumber: string;
            contentDescription: string | null;
            entryChannel: import("@prisma/client").$Enums.EntryChannel;
            countryOfOrigin: string;
            senderName: string | null;
            senderCity: string | null;
            recipientName: string | null;
            recipientCity: string | null;
            weight: import("@prisma/client/runtime/client").Decimal | null;
            warehouse: string | null;
            notes: string | null;
            photos: string[];
            registeredById: string;
        } | null;
        payment: {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.PaymentStatus;
            declarationId: string;
            amount: import("@prisma/client/runtime/client").Decimal;
            method: import("@prisma/client").$Enums.PaymentMethod;
            transactionRef: string | null;
            paidAt: Date | null;
        } | null;
        invoice: {
            id: string;
            declarationId: string;
            totalAmount: import("@prisma/client/runtime/client").Decimal;
            invoiceNumber: string;
            taxesSnapshot: import("@prisma/client/runtime/client").JsonValue;
            feesSnapshot: import("@prisma/client/runtime/client").JsonValue;
            generatedAt: Date;
        } | null;
        examinedBy: {
            id: string;
            fullName: string;
        } | null;
        items: {
            id: string;
            createdAt: Date;
            category: string;
            declarationId: string;
            brand: string | null;
            model: string | null;
            imei: string | null;
            serialNumber: string | null;
            quantity: number;
            declaredValue: import("@prisma/client/runtime/client").Decimal;
            currency: string;
            usage: import("@prisma/client").$Enums.ItemUsage;
        }[];
        documents: {
            id: string;
            declarationId: string;
            type: import("@prisma/client").$Enums.DocumentType;
            fileUrl: string;
            uploadedAt: Date;
        }[];
        fees: ({
            addedBy: {
                id: string;
                fullName: string;
            };
        } & {
            id: string;
            createdAt: Date;
            description: string | null;
            declarationId: string;
            type: string;
            amount: import("@prisma/client/runtime/client").Decimal;
            addedById: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        status: import("@prisma/client").$Enums.DeclarationStatus;
        updatedAt: Date;
        category: string | null;
        declaredValue: import("@prisma/client/runtime/client").Decimal | null;
        currency: string;
        declarationNumber: string;
        type: import("@prisma/client").$Enums.DeclarationType;
        declarantName: string;
        declarantPhone: string;
        declarantEmail: string | null;
        trackingNumber: string | null;
        contentDescription: string | null;
        entryChannel: import("@prisma/client").$Enums.EntryChannel;
        countryOfOrigin: string;
        approximateWeight: import("@prisma/client/runtime/client").Decimal | null;
        hasPriorDeclaration: boolean;
        examinedById: string | null;
        examinedAt: Date | null;
        totalTaxes: import("@prisma/client/runtime/client").Decimal | null;
        totalFees: import("@prisma/client/runtime/client").Decimal | null;
        totalPenalties: import("@prisma/client/runtime/client").Decimal | null;
        totalAmount: import("@prisma/client/runtime/client").Decimal | null;
    }>;
    private logEvent;
}
