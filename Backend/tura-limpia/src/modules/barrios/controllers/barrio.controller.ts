import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { PaginacionDto } from '../../../core/dtos/paginacion.dto.js';
import { AdministradorGuard } from '../../../core/guards/administrador.guard.js';
import { IdPipe } from '../../../core/pipes/id.pipe.js';
import { ActualizarBarrioDto, CrearBarrioDto } from '../dtos/barrio.dto.js';
import { BarrioService } from '../services/barrio.service.js';

/** RF-09: registrar, listar y editar barrios o sectores. */
@Controller('api/v1/barrios')
@UseGuards(AdministradorGuard)
export class BarrioController {
  constructor(private readonly servicio: BarrioService) {}

  /**
   * GET /api/v1/barrios: lista paginada, con búsqueda por nombre y la cantidad
   * de rutas que atienden cada barrio.
   */
  @Get()
  listar(@Query() filtros: PaginacionDto) {
    return this.servicio.listar(filtros);
  }

  /** POST /api/v1/barrios: registra un barrio o sector. */
  @Post()
  crear(@Body() datos: CrearBarrioDto) {
    return this.servicio.crear(datos);
  }

  /** GET /api/v1/barrios/:id: consulta un barrio. */
  @Get(':id')
  obtener(@Param('id', IdPipe) id: number) {
    return this.servicio.obtener(id);
  }

  /** PATCH /api/v1/barrios/:id: edita el nombre o la descripción. */
  @Patch(':id')
  actualizar(@Param('id', IdPipe) id: number, @Body() datos: ActualizarBarrioDto) {
    return this.servicio.actualizar(id, datos);
  }
}
