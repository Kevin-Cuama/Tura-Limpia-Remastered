import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { PaginacionDto, paginar } from '../../../core/dtos/paginacion.dto.js';
import { ActualizarBarrioDto, BarrioRespuesta, CrearBarrioDto } from '../dtos/barrio.dto.js';
import { Barrio } from '../models/barrio.model.js';
import { BarrioRepository } from '../repositories/barrio.repository.js';

export function aBarrioRespuesta(b: Barrio): BarrioRespuesta {
  return {
    id: b.id,
    nombre: b.nombre,
    descripcion: b.descripcion ?? null,
    cantidadRutas: Number(b.get('cantidadRutas') ?? 0),
  };
}

/** Barrios y sectores de Buenaventura atendidos por el servicio (RF-09). */
@Injectable()
export class BarrioService {
  async listar(filtros: PaginacionDto) {
    const { rows, count } = await BarrioRepository.listar(filtros);
    return paginar(rows.map(aBarrioRespuesta), count, filtros);
  }

  async obtener(id: number) {
    return aBarrioRespuesta(await this.buscar(id));
  }

  async crear(datos: CrearBarrioDto) {
    await this.validarNombreLibre(datos.nombre);
    const barrio = await BarrioRepository.crear({
      nombre: datos.nombre,
      descripcion: datos.descripcion || null,
    });
    return aBarrioRespuesta(barrio);
  }

  async actualizar(id: number, datos: ActualizarBarrioDto) {
    const barrio = await this.buscar(id);
    if (datos.nombre) await this.validarNombreLibre(datos.nombre, id);
    await barrio.update({
      ...datos,
      ...(datos.descripcion !== undefined ? { descripcion: datos.descripcion || null } : {}),
    });
    return aBarrioRespuesta(barrio);
  }

  private async buscar(id: number) {
    const barrio = await BarrioRepository.buscarPorId(id);
    if (!barrio) throw new NotFoundException(MensajesError.BARRIO_NO_ENCONTRADO);
    return barrio;
  }

  private async validarNombreLibre(nombre: string, excluirId?: number) {
    if (await BarrioRepository.buscarPorNombre(nombre, excluirId)) {
      throw new ConflictException(MensajesError.BARRIO_REPETIDO);
    }
  }
}
