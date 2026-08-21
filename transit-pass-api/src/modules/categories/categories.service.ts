import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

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

  async create(dto: CreateCategoryDto) {
    const existing = await this.prisma.category.findUnique({ where: { value: dto.value } });
    if (existing) throw new ConflictException(`Une catégorie avec la valeur "${dto.value}" existe déjà`);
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

  async toggle(id: string) {
    const cat = await this.prisma.category.findUnique({ where: { id } });
    if (!cat) throw new NotFoundException('Catégorie introuvable');
    return this.prisma.category.update({
      where: { id },
      data: { isActive: !cat.isActive },
    });
  }
}
