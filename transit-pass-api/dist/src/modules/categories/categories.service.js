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
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma.service");
let CategoriesService = class CategoriesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.category.findMany({
            where: { isActive: true },
            orderBy: [{ sortOrder: 'asc' }, { group: 'asc' }],
            select: { id: true, value: true, label: true, group: true, hasImei: true },
        });
    }
    findAllAdmin() {
        return this.prisma.category.findMany({
            orderBy: [{ group: 'asc' }, { sortOrder: 'asc' }],
            select: {
                id: true,
                value: true,
                label: true,
                group: true,
                hasImei: true,
                sortOrder: true,
                isActive: true,
                _count: { select: { taxRules: true } },
            },
        });
    }
    async create(dto) {
        const existing = await this.prisma.category.findUnique({ where: { value: dto.value } });
        if (existing)
            throw new common_1.ConflictException(`Une catégorie avec la valeur "${dto.value}" existe déjà`);
        return this.prisma.category.create({
            data: {
                value: dto.value,
                label: dto.label,
                group: dto.group,
                hasImei: dto.hasImei ?? false,
                sortOrder: dto.sortOrder ?? 99,
            },
        });
    }
    async toggle(id) {
        const cat = await this.prisma.category.findUnique({ where: { id } });
        if (!cat)
            throw new common_1.NotFoundException('Catégorie introuvable');
        return this.prisma.category.update({
            where: { id },
            data: { isActive: !cat.isActive },
        });
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map