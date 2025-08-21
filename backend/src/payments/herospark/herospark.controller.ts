import { Body, Controller, Param, Post } from '@nestjs/common';
import { HeroSparkService } from './herospark.service';

@Controller('payments/herospark')
export class HeroSparkController {
  constructor(private service: HeroSparkService) {}

  @Post('checkout/:appointmentId')
  createCheckout(@Param('appointmentId') appointmentId: string) {
    return this.service.createCheckout(appointmentId);
  }

  @Post('webhook')
  webhook(@Body() payload: any) {
    return this.service.handleWebhook(payload);
  }
}

