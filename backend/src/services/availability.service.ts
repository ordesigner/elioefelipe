import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AvailabilityService {
  constructor(private prisma: PrismaService) {}

  listByProfessional(professionalId: string) {
    return this.prisma.availabilityRule.findMany({ where: { professionalId } });
  }

  create(input: { professionalId: string; weekday: number; startTime: string; endTime: string }) {
    return this.prisma.availabilityRule.create({ data: input });
  }

  delete(id: string) {
    return this.prisma.availabilityRule.delete({ where: { id } });
  }
}

