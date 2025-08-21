import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { IsInt, IsString, Matches, Max, Min } from 'class-validator';
import { AuthGuard } from '@nestjs/passport';

class CreateAvailabilityDto {
  @IsInt() @Min(0) @Max(6) weekday: number;
  @IsString() @Matches(/^\d{2}:\d{2}$/) startTime: string;
  @IsString() @Matches(/^\d{2}:\d{2}$/) endTime: string;
}

@UseGuards(AuthGuard('jwt'))
@Controller('availability')
export class AvailabilityController {
  constructor(private service: AvailabilityService) {}

  @Get(':professionalId')
  list(@Param('professionalId') professionalId: string) {
    return this.service.listByProfessional(professionalId);
  }

  @Post(':professionalId')
  create(@Param('professionalId') professionalId: string, @Body() body: CreateAvailabilityDto) {
    return this.service.create({ professionalId, ...body });
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}

