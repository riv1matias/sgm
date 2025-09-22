import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class CertificatesService {
  constructor(private readonly prisma: PrismaService) {}

  async create() {
    // Implementación del servicio de certificados
    return { message: 'Certificates service placeholder' };
  }
}
