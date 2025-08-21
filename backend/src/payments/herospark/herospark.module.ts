import { Module } from '@nestjs/common';
import { HeroSparkService } from './herospark.service';
import { HeroSparkController } from './herospark.controller';

@Module({
  providers: [HeroSparkService],
  exports: [HeroSparkService],
  controllers: [HeroSparkController],
})
export class HeroSparkModule {}

