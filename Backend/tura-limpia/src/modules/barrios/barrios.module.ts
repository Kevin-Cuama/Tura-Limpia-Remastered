import { Module } from '@nestjs/common';
import { BarrioController } from './controllers/barrio.controller.js';
import { BarrioService } from './services/barrio.service.js';

/**
 * Módulo de barrios y sectores (RF-09): une el controlador con el servicio.
 * El modelo Barrio se registra en database/provider/turadb.ts.
 */
@Module({
  controllers: [BarrioController],
  providers: [BarrioService],
})
export class BarriosModule {}
