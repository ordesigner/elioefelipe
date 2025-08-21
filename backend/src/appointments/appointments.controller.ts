import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { IsDateString, IsEmail, IsString } from 'class-validator';

class CreateAppointmentDto {
  @IsString() professionalId: string;
  @IsString() serviceId: string;
  @IsDateString() startDateTime: string;
  patient: { name: string; email: string; phone: string };
}

@Controller('appointments')
export class AppointmentsController {
  constructor(private service: AppointmentsService) {}

  @Post()
  async create(@Body() body: CreateAppointmentDto) {
    const { professionalId, serviceId, startDateTime, patient } = body;
    const { appointment } = await this.service.createAppointment({
      professionalId,
      serviceId,
      startDateTime: new Date(startDateTime),
      patient,
    });
    return { appointment };
  }

  @Get('professional/:id')
  listByProfessional(@Param('id') professionalId: string) {
    return this.service.listByProfessional(professionalId);
  }

  @Patch(':id/status/:status')
  setStatus(@Param('id') id: string, @Param('status') status: any) {
    return this.service.setStatus(id, status);
  }
}

