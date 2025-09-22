import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class ProvidersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.provider.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
    });
  }
}
