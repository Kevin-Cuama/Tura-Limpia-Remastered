import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AdministradorGuard } from '../../../core/guards/administrador.guard.js';
import { ServiciosDelDiaDto } from '../dtos/dashboard.dto.js';
import { DashboardService } from '../services/dashboard.service.js';

@Controller('api/v1/dashboard')
@UseGuards(AdministradorGuard)
export class DashboardController {
  constructor(private readonly servicio: DashboardService) {}

  /** RF-19 */
  @Get('indicadores')
  indicadores() {
    return this.servicio.indicadores();
  }

  /** RF-20: ?fecha=AAAA-MM-DD&idRuta=&idConductor=&idVehiculo= */
  @Get('servicios-del-dia')
  serviciosDelDia(@Query() filtros: ServiciosDelDiaDto) {
    return this.servicio.serviciosDelDia(filtros);
  }
}
