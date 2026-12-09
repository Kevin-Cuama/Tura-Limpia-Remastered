import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AdministradorGuard } from '../../../core/guards/administrador.guard.js';
import { IdPipe } from '../../../core/pipes/id.pipe.js';
import {
  ActualizarConductorDto,
  CrearConductorDto,
  ListarConductoresDto,
} from '../dtos/conductor.dto.js';
import { ConductorService } from '../services/conductor.service.js';

/** RF-07 y RF-08. Todas las rutas exigen token de administrador (RF-03). */
@Controller('api/v1/conductores')
@UseGuards(AdministradorGuard)
export class ConductorController {
  constructor(private readonly servicio: ConductorService) {}

  /**
   * GET /api/v1/conductores: lista paginada. Filtros opcionales: buscar (nombre,
   * apellido, documento o licencia) y estado (ACTIVO o INACTIVO).
   */
  @Get()
  listar(@Query() filtros: ListarConductoresDto) {
    return this.servicio.listar(filtros);
  }

  /**
   * POST /api/v1/conductores: registra un conductor. Los datos se validan con
   * CrearConductorDto antes de llegar al servicio.
   */
  @Post()
  crear(@Body() datos: CrearConductorDto) {
    return this.servicio.crear(datos);
  }

  /**
   * GET /api/v1/conductores/:id: consulta un conductor, incluido si su licencia
   * está vigente.
   */
  @Get(':id')
  obtener(@Param('id', IdPipe) id: number) {
    return this.servicio.obtener(id);
  }

  /** PATCH /api/v1/conductores/:id: edita los datos enviados (los demás no cambian). */
  @Patch(':id')
  actualizar(@Param('id', IdPipe) id: number, @Body() datos: ActualizarConductorDto) {
    return this.servicio.actualizar(id, datos);
  }

  /** PATCH /api/v1/conductores/:id/desactivar: lo deja inactivo. */
  @Patch(':id/desactivar')
  desactivar(@Param('id', IdPipe) id: number) {
    return this.servicio.desactivar(id);
  }

  /** PATCH /api/v1/conductores/:id/activar: lo vuelve a dejar activo. */
  @Patch(':id/activar')
  activar(@Param('id', IdPipe) id: number) {
    return this.servicio.activar(id);
  }
}
