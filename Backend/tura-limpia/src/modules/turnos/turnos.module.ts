import { Module } from '@nestjs/common';
import { TurnoController } from './controllers/turno.controller.js';
import { TurnoService } from './services/turno.service.js';

/**
 * Módulo de turnos (RF-14): une el controlador con el servicio. Lo usan las
 * programaciones para saber el horario de cada servicio.
 */
@Module({
  controllers: [TurnoController],
  providers: [TurnoService],
})
export class TurnosModule {}
