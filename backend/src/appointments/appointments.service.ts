import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async createAppointment(input: {
    professionalId: string;
    patient: { name: string; email: string; phone: string };
    serviceId: string;
    startDateTime: Date;
  }) {
    const service = await this.prisma.serviceType.findUnique({ where: { id: input.serviceId } });
    if (!service) throw new NotFoundException('Service not found');

    const patient = await this.prisma.patient.upsert({
      where: { email: input.patient.email },
      update: { name: input.patient.name, phone: input.patient.phone },
      create: { name: input.patient.name, email: input.patient.email, phone: input.patient.phone },
    });

    const end = new Date(input.startDateTime.getTime() + service.durationMin * 60000);

    const appointment = await this.prisma.appointment.create({
      data: {
        professionalId: input.professionalId,
        patientId: patient.id,
        serviceId: service.id,
        startDateTime: input.startDateTime,
        endDateTime: end,
        status: 'booked',
        statusPayment: 'pending',
      },
    });

    return { appointment };
  }

  listByProfessional(professionalId: string) {
    return this.prisma.appointment.findMany({
      where: { professionalId },
      include: { patient: true, service: true },
      orderBy: { startDateTime: 'desc' },
    });
  }

  async setStatus(id: string, status: 'booked' | 'confirmed' | 'cancelled' | 'completed') {
    return this.prisma.appointment.update({ where: { id }, data: { status } });
  }
}

