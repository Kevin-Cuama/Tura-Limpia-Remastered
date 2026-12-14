import { Module } from '@nestjs/common';
import { ConductorController } from './controllers/conductor.controller.js';
import { ConductorService } from './services/conductor.service.js';

/**
 * Módulo de conductores (RF-07 y RF-08): une el controlador con el servicio.
 * El modelo Conductor se registra en database/provider/turadb.ts.
 */
@Module({
  controllers: [ConductorController],
  providers: [ConductorService],
})
export class ConductoresModule {}
