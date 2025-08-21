import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ServiceTypeService } from './service-type.service';
import { IsEnum, IsInt, IsString, Min, MinLength } from 'class-validator';
import { AuthGuard } from '@nestjs/passport';

class CreateServiceTypeDto {
  @IsString() @MinLength(2) name: string;
  @IsInt() @Min(15) durationMin: number;
  @IsInt() @Min(0) priceCents: number;
  @IsEnum(['online', 'in_person'] as const) modality: 'online' | 'in_person';
}

class UpdateServiceTypeDto {
  @IsString() @MinLength(2) name?: string;
  @IsInt() @Min(15) durationMin?: number;
  @IsInt() @Min(0) priceCents?: number;
  @IsEnum(['online', 'in_person'] as const) modality?: 'online' | 'in_person';
}

@Controller('service-types')
export class ServiceTypeController {
  constructor(private service: ServiceTypeService) {}

  @Get(':professionalId')
  list(@Param('professionalId') professionalId: string) {
    return this.service.listByProfessional(professionalId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Req() req: any, @Body() body: CreateServiceTypeDto) {
    const professionalId = req.user?.professionalId;
    return this.service.create({ ...body, professionalId });
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateServiceTypeDto) {
    return this.service.update(id, body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}

