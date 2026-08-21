import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
export declare class CategoriesController {
    private readonly service;
    constructor(service: CategoriesService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        hasImei: boolean;
        id: string;
        value: string;
        label: string;
        group: string;
    }[]>;
    findAllAdmin(): import("@prisma/client").Prisma.PrismaPromise<{
        hasImei: boolean;
        id: string;
        value: string;
        label: string;
        group: string;
        sortOrder: number;
        isActive: boolean;
        _count: {
            taxRules: number;
        };
    }[]>;
    create(dto: CreateCategoryDto): Promise<{
        hasImei: boolean;
        id: string;
        createdAt: Date;
        value: string;
        label: string;
        group: string;
        sortOrder: number;
        isActive: boolean;
    }>;
    toggle(id: string): Promise<{
        hasImei: boolean;
        id: string;
        createdAt: Date;
        value: string;
        label: string;
        group: string;
        sortOrder: number;
        isActive: boolean;
    }>;
}
