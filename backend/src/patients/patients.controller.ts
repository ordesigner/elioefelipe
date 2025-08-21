import { Body, Controller, Post } from '@nestjs/common';
import { PatientsService } from './patients.service';

@Controller('patients')
export class PatientsController {
  constructor(private service: PatientsService) {}

  @Post('anonymize')
  anonymize(@Body() body: { email: string }) {
    return this.service.anonymizeByEmail(body.email);
  }
}

