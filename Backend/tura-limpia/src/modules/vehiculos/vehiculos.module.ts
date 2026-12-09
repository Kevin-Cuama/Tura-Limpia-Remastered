import { Module } from '@nestjs/common';
import { VehiculoController } from './controllers/vehiculo.controller.js';
import { VehiculoService } from './services/vehiculo.service.js';

/**
 * Módulo de vehículos (RF-05 y RF-06): une el controlador con el servicio.
 * El modelo Vehiculo se registra en database/provider/turadb.ts.
 */
@Module({
  controllers: [VehiculoController],
  providers: [VehiculoService],
})
export class VehiculosModule {}
