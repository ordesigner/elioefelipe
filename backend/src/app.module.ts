import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ServicesModule } from './services/services.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { HeroSparkModule } from './payments/herospark/herospark.module';
import { ExportController } from './export/export.controller';
import { RemindersModule } from './reminders/reminders.module';
import { PatientsModule } from './patients/patients.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    ServicesModule,
    AppointmentsModule,
    HeroSparkModule,
    RemindersModule,
    PatientsModule,
  ],
  controllers: [AppController, ExportController],
  providers: [AppService],
})
export class AppModule {}
