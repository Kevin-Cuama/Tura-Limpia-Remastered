import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AdministradorGuard } from '../../../core/guards/administrador.guard.js';
import { ServiciosDelDiaDto } from '../dtos/dashboard.dto.js';
import { DashboardService } from '../services/dashboard.service.js';

/**
 * Rutas del panel principal. Todas exigen la sesión del administrador
 * (AdministradorGuard) y solo leen datos: no modifican nada.
 */
@Controller('api/v1/dashboard')
@UseGuards(AdministradorGuard)
export class DashboardController {
  constructor(private readonly servicio: DashboardService) {}

  /**
   * GET /api/v1/dashboard/indicadores (RF-19).
   * Devuelve los totales de vehículos por estado, conductores activos e inactivos,
   * rutas activas, suspendidas y programadas, y las programaciones activas.
   */
  @Get('indicadores')
  indicadores() {
    return this.servicio.indicadores();
  }

  /**
   * GET /api/v1/dashboard/servicios-del-dia (RF-20).
   * Lista los servicios que se prestan en una fecha (hoy, si no se envía) y
   * permite filtrar: ?fecha=AAAA-MM-DD&idRuta=&idConductor=&idVehiculo=
   * Los filtros se validan con ServiciosDelDiaDto.
   */
  @Get('servicios-del-dia')
  serviciosDelDia(@Query() filtros: ServiciosDelDiaDto) {
    return this.servicio.serviciosDelDia(filtros);
  }
}
