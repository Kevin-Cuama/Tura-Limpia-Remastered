import { Module } from '@nestjs/common';
import { TurnoController } from './controllers/turno.controller.js';
import { TurnoService } from './services/turno.service.js';

@Module({
  controllers: [TurnoController],
  providers: [TurnoService],
})
export class TurnosModule {}
