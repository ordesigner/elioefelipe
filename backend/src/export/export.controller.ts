import { Controller, Get, Param, Res } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { Response } from 'express';

@Controller('export')
export class ExportController {
  constructor(private prisma: PrismaService) {}

  @Get('appointments/:professionalId.csv')
  async exportAppointments(@Param('professionalId') professionalId: string, @Res() res: Response) {
    const rows = await this.prisma.appointment.findMany({
      where: { professionalId },
      include: { patient: true, service: true },
      orderBy: { startDateTime: 'desc' },
    });
    const header = ['startDateTime','endDateTime','status','statusPayment','patientName','patientEmail','patientPhone','serviceName','priceCents'];
    const csv = [header.join(',')].concat(rows.map(r => [
      r.startDateTime.toISOString(),
      r.endDateTime.toISOString(),
      r.status,
      r.statusPayment,
      r.patient.name,
      r.patient.email,
      r.patient.phone,
      r.service.name,
      r.service.priceCents,
    ].join(','))).join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.send(csv);
  }
}

