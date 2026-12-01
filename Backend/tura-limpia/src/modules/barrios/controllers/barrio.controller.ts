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

  @Get()
  listar(@Query() filtros: PaginacionDto) {
    return this.servicio.listar(filtros);
  }

  @Post()
  crear(@Body() datos: CrearBarrioDto) {
    return this.servicio.crear(datos);
  }

  @Get(':id')
  obtener(@Param('id', IdPipe) id: number) {
    return this.servicio.obtener(id);
  }

  @Patch(':id')
  actualizar(@Param('id', IdPipe) id: number, @Body() datos: ActualizarBarrioDto) {
    return this.servicio.actualizar(id, datos);
  }
}
