import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AdministradorGuard } from '../../../core/guards/administrador.guard.js';
import { IdPipe } from '../../../core/pipes/id.pipe.js';
import { ActualizarTurnoDto, CrearTurnoDto } from '../dtos/turno.dto.js';
import { TurnoService } from '../services/turno.service.js';

/** RF-14. Los turnos son pocos, por eso el listado no se pagina. */
@Controller('api/v1/turnos')
@UseGuards(AdministradorGuard)
export class TurnoController {
  constructor(private readonly servicio: TurnoService) {}

  @Get()
  listar() {
    return this.servicio.listar();
  }

  @Post()
  crear(@Body() datos: CrearTurnoDto) {
    return this.servicio.crear(datos);
  }

  @Get(':id')
  obtener(@Param('id', IdPipe) id: number) {
    return this.servicio.obtener(id);
  }

  @Patch(':id')
  actualizar(@Param('id', IdPipe) id: number, @Body() datos: ActualizarTurnoDto) {
    return this.servicio.actualizar(id, datos);
  }
}
