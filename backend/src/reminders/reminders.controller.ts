import { Body, Controller, Post } from '@nestjs/common';
import { RemindersService } from './reminders.service';

@Controller('reminders')
export class RemindersController {
  constructor(private service: RemindersService) {}

  @Post('email')
  email(@Body() body: { to: string; subject: string; body: string }) {
    return this.service.sendEmail(body.to, body.subject, body.body);
  }

  @Post('whatsapp')
  whatsapp(@Body() body: { to: string; message: string }) {
    return this.service.sendWhatsApp(body.to, body.message);
  }
}

