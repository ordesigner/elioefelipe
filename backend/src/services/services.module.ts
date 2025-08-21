import { Module } from '@nestjs/common';
import { ServiceTypeController } from './service-type.controller';
import { ServiceTypeService } from './service-type.service';
import { AvailabilityController } from './availability.controller';
import { AvailabilityService } from './availability.service';

@Module({
  controllers: [ServiceTypeController, AvailabilityController],
  providers: [ServiceTypeService, AvailabilityService],
  exports: [ServiceTypeService, AvailabilityService],
})
export class ServicesModule {}

