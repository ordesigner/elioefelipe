import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ServiceTypeService {
  constructor(private prisma: PrismaService) {}

  listByProfessional(professionalId: string) {
    return this.prisma.serviceType.findMany({ where: { professionalId } });
  }

  create(input: {
    professionalId: string;
    name: string;
    durationMin: number;
    priceCents: number;
    modality: 'online' | 'in_person';
  }) {
    return this.prisma.serviceType.create({ data: input });
  }

  update(id: string, data: Partial<{ name: string; durationMin: number; priceCents: number; modality: 'online' | 'in_person' }>) {
    return this.prisma.serviceType.update({ where: { id }, data });
  }

  delete(id: string) {
    return this.prisma.serviceType.delete({ where: { id } });
  }
}

