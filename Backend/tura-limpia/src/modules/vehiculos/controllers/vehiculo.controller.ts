import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AdministradorGuard } from '../../../core/guards/administrador.guard.js';
import { IdPipe } from '../../../core/pipes/id.pipe.js';
import {
  ActualizarVehiculoDto,
  CambiarEstadoVehiculoDto,
  CrearVehiculoDto,
  ListarVehiculosDto,
} from '../dtos/vehiculo.dto.js';
import { VehiculoService } from '../services/vehiculo.service.js';

/** RF-05 y RF-06. Todas las rutas exigen token de administrador (RF-03). */
@Controller('api/v1/vehiculos')
@UseGuards(AdministradorGuard)
export class VehiculoController {
  constructor(private readonly servicio: VehiculoService) {}

  /**
   * GET /api/v1/vehiculos: lista paginada. Filtros opcionales: buscar (placa,
   * marca o modelo), estadoOperativo y activo.
   */
  @Get()
  listar(@Query() filtros: ListarVehiculosDto) {
    return this.servicio.listar(filtros);
  }

  /**
   * POST /api/v1/vehiculos: registra un vehículo. Los datos se validan con
   * CrearVehiculoDto antes de llegar al servicio.
   */
  @Post()
  crear(@Body() datos: CrearVehiculoDto) {
    return this.servicio.crear(datos);
  }

  /**
   * GET /api/v1/vehiculos/:id: consulta un vehículo. IdPipe exige que el id sea
   * un número entero; si no, responde 400.
   */
  @Get(':id')
  obtener(@Param('id', IdPipe) id: number) {
    return this.servicio.obtener(id);
  }

  /** PATCH /api/v1/vehiculos/:id: edita los datos enviados (los demás no cambian). */
  @Patch(':id')
  actualizar(@Param('id', IdPipe) id: number, @Body() datos: ActualizarVehiculoDto) {
    return this.servicio.actualizar(id, datos);
  }

  /**
   * PATCH /api/v1/vehiculos/:id/estado: cambia solo el estado operativo (RF-06).
   * Lo usa la lista desplegable de la tabla en el frontend.
   */
  @Patch(':id/estado')
  cambiarEstado(@Param('id', IdPipe) id: number, @Body() datos: CambiarEstadoVehiculoDto) {
    return this.servicio.cambiarEstado(id, datos.estadoOperativo);
  }

  /** PATCH /api/v1/vehiculos/:id/desactivar: lo deja inactivo y fuera de servicio. */
  @Patch(':id/desactivar')
  desactivar(@Param('id', IdPipe) id: number) {
    return this.servicio.desactivar(id);
  }

  /** PATCH /api/v1/vehiculos/:id/activar: lo vuelve a dejar activo y disponible. */
  @Patch(':id/activar')
  activar(@Param('id', IdPipe) id: number) {
    return this.servicio.activar(id);
  }
}
