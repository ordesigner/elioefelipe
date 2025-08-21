import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class HeroSparkService {
  private apiKey: string;
  constructor(private prisma: PrismaService, config: ConfigService) {
    this.apiKey = config.get<string>('HEROSPARK_API_KEY') ?? 'test_key';
  }

  async createCheckout(appointmentId: string) {
    // Placeholder call - simulate HeroSpark checkout link creation
    const appointment = await this.prisma.appointment.findUnique({ where: { id: appointmentId }, include: { service: true, patient: true } });
    if (!appointment) throw new Error('Appointment not found');
    const amountCents = appointment.service.priceCents;

    const payment = await this.prisma.payment.create({
      data: {
        appointmentId: appointment.id,
        provider: 'herospark',
        providerChargeId: 'hs_fake_' + appointment.id,
        status: 'pending',
        amountCents,
      },
    });

    const checkoutUrl = `https://checkout.herospark.example/charge/${payment.providerChargeId}`;
    return { checkoutUrl };
  }

  async handleWebhook(payload: any) {
    // Expecting: { providerChargeId, status: 'paid' | 'failed' }
    const { providerChargeId, status } = payload;
    const payment = await this.prisma.payment.findFirst({ where: { providerChargeId } });
    if (!payment) return { ok: true };

    const updated = await this.prisma.payment.update({ where: { id: payment.id }, data: { status } });
    await this.prisma.appointment.update({ where: { id: payment.appointmentId }, data: { statusPayment: status === 'paid' ? 'paid' : 'failed' } });
    return { ok: true };
  }
}

