import { Body, Controller, Get, Param, Patch, Post, Put, Query, UseGuards } from '@nestjs/common';
import { AdministradorGuard } from '../../../core/guards/administrador.guard.js';
import { IdPipe } from '../../../core/pipes/id.pipe.js';
import {
  ActualizarRutaDto,
  AsignarBarriosDto,
  CrearRutaDto,
  GuardarRecorridoDto,
  ListarRutasDto,
} from '../dtos/ruta.dto.js';
import { RutaService } from '../services/ruta.service.js';

/** RF-10 a RF-13. Todas las rutas exigen token de administrador (RF-03). */
@Controller('api/v1/rutas')
@UseGuards(AdministradorGuard)
export class RutaController {
  constructor(private readonly servicio: RutaService) {}

  @Get()
  listar(@Query() filtros: ListarRutasDto) {
    return this.servicio.listar(filtros);
  }

  @Post()
  crear(@Body() datos: CrearRutaDto) {
    return this.servicio.crear(datos);
  }

  @Get(':id')
  obtener(@Param('id', IdPipe) id: number) {
    return this.servicio.obtener(id);
  }

  @Patch(':id')
  actualizar(@Param('id', IdPipe) id: number, @Body() datos: ActualizarRutaDto) {
    return this.servicio.actualizar(id, datos);
  }

  @Patch(':id/suspender')
  suspender(@Param('id', IdPipe) id: number) {
    return this.servicio.suspender(id);
  }

  @Patch(':id/activar')
  activar(@Param('id', IdPipe) id: number) {
    return this.servicio.activar(id);
  }

  @Put(':id/barrios')
  asignarBarrios(@Param('id', IdPipe) id: number, @Body() datos: AsignarBarriosDto) {
    return this.servicio.asignarBarrios(id, datos.barrios);
  }

  @Get(':id/recorrido')
  obtenerRecorrido(@Param('id', IdPipe) id: number) {
    return this.servicio.obtenerRecorrido(id);
  }

  @Put(':id/recorrido')
  guardarRecorrido(@Param('id', IdPipe) id: number, @Body() datos: GuardarRecorridoDto) {
    return this.servicio.guardarRecorrido(id, datos.puntos);
  }
}
