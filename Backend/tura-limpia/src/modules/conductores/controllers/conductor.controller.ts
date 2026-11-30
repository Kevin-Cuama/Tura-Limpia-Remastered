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

  @Get()
  listar(@Query() filtros: ListarConductoresDto) {
    return this.servicio.listar(filtros);
  }

  @Post()
  crear(@Body() datos: CrearConductorDto) {
    return this.servicio.crear(datos);
  }

  @Get(':id')
  obtener(@Param('id', IdPipe) id: number) {
    return this.servicio.obtener(id);
  }

  @Patch(':id')
  actualizar(@Param('id', IdPipe) id: number, @Body() datos: ActualizarConductorDto) {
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
}
