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

  /** GET /api/v1/turnos: todos los turnos, ordenados por hora de inicio. */
  @Get()
  listar() {
    return this.servicio.listar();
  }

  /**
   * POST /api/v1/turnos: crea un turno con nombre, hora de inicio y hora de fin
   * (formato HH:MM).
   */
  @Post()
  crear(@Body() datos: CrearTurnoDto) {
    return this.servicio.crear(datos);
  }

  /** GET /api/v1/turnos/:id: consulta un turno con su duración. */
  @Get(':id')
  obtener(@Param('id', IdPipe) id: number) {
    return this.servicio.obtener(id);
  }

  /** PATCH /api/v1/turnos/:id: edita el nombre o el horario. */
  @Patch(':id')
  actualizar(@Param('id', IdPipe) id: number, @Body() datos: ActualizarTurnoDto) {
    return this.servicio.actualizar(id, datos);
  }
}
