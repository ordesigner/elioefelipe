import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class RemindersService {
  private readonly logger = new Logger(RemindersService.name);

  async sendEmail(to: string, subject: string, body: string) {
    // Placeholder: integrate with provider (e.g., Resend, Sendgrid)
    this.logger.log(`Email -> ${to}: ${subject}`);
    return { ok: true };
  }

  async sendWhatsApp(to: string, message: string) {
    // Placeholder: integrate with provider (e.g., Twilio, Zenvia)
    this.logger.log(`WhatsApp -> ${to}: ${message}`);
    return { ok: true };
  }
}

