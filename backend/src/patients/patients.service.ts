import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) {}

  async anonymizeByEmail(email: string) {
    const patient = await this.prisma.patient.findUnique({ where: { email } });
    if (!patient) return { ok: true };
    await this.prisma.appointment.updateMany({ where: { patientId: patient.id }, data: { status: 'cancelled' } });
    await this.prisma.patient.update({
      where: { id: patient.id },
      data: {
        name: 'Anonymized',
        email: `anon-${patient.id}@example.com`,
        phone: '0000000000',
      },
    });
    return { ok: true };
  }
}

