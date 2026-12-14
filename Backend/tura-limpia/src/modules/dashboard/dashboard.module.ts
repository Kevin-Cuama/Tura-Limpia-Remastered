import { Module } from '@nestjs/common';
import { DashboardController } from './controllers/dashboard.controller.js';
import { DashboardService } from './services/dashboard.service.js';

/**
 * Módulo del dashboard (RF-19 y RF-20). No tiene modelos propios: lee los de
 * vehículos, conductores, rutas y programaciones para calcular los indicadores.
 */
@Module({
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
