import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class CatalogsService {
  constructor(private readonly prisma: PrismaService) {}

  async getLaborCodes() {
    return this.prisma.laborCode.findMany({
      include: {
        prices: {
          orderBy: { validFrom: 'desc' },
          take: 1,
        },
      },
      orderBy: { code: 'asc' },
    });
  }

  async getMaterialCodes() {
    return this.prisma.materialCode.findMany({
      orderBy: { code: 'asc' },
    });
  }

  async getRegions() {
    return this.prisma.region.findMany({
      orderBy: { name: 'asc' },
    });
  }
}
