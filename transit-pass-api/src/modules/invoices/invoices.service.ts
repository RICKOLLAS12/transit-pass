import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class InvoicesService {
  constructor(private readonly prisma: PrismaService) {}

  async getByDeclaration(declarationId: string) {
    const invoice = await this.prisma.invoice.findUnique({
      where: { declarationId },
      include: {
        declaration: {
          select: {
            declarationNumber: true,
            declarantName: true,
            declarantPhone: true,
            declarantEmail: true,
            type: true,
            entryChannel: true,
            countryOfOrigin: true,
            totalAmount: true,
            status: true,
          },
        },
      },
    });

    if (!invoice) throw new NotFoundException('Facture introuvable pour cette déclaration');
    return invoice;
  }

  async getByNumber(invoiceNumber: string) {
    const invoice = await this.prisma.invoice.findUnique({
      where: { invoiceNumber },
      include: {
        declaration: {
          select: {
            declarationNumber: true,
            declarantName: true,
            declarantPhone: true,
            declarantEmail: true,
            type: true,
            entryChannel: true,
            countryOfOrigin: true,
            totalAmount: true,
            status: true,
          },
        },
      },
    });

    if (!invoice) throw new NotFoundException('Facture introuvable');
    return invoice;
  }
}
