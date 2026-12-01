import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AdministradorGuard } from '../../../core/guards/administrador.guard.js';
import { IdPipe } from '../../../core/pipes/id.pipe.js';
import {
  ActualizarProgramacionDto,
  CrearProgramacionDto,
  ListarProgramacionesDto,
} from '../dtos/programacion.dto.js';
import { ProgramacionService } from '../services/programacion.service.js';

/** RF-15 a RF-18. Todas las rutas exigen token de administrador (RF-03). */
@Controller('api/v1/programaciones')
@UseGuards(AdministradorGuard)
export class ProgramacionController {
  constructor(private readonly servicio: ProgramacionService) {}

  @Get()
  listar(@Query() filtros: ListarProgramacionesDto) {
    return this.servicio.listar(filtros);
  }

  @Post()
  crear(@Body() datos: CrearProgramacionDto) {
    return this.servicio.crear(datos);
  }

  @Get(':id')
  obtener(@Param('id', IdPipe) id: number) {
    return this.servicio.obtener(id);
  }

  @Patch(':id')
  actualizar(@Param('id', IdPipe) id: number, @Body() datos: ActualizarProgramacionDto) {
    return this.servicio.actualizar(id, datos);
  }

  @Patch(':id/desactivar')
  desactivar(@Param('id', IdPipe) id: number) {
    return this.servicio.desactivar(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', IdPipe) id: number) {
    return this.servicio.activar(id);
  }

  @Patch(':id/cancelar')
  cancelar(@Param('id', IdPipe) id: number) {
    return this.servicio.cancelar(id);
  }
}
