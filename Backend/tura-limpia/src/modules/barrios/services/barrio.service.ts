import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { PaginacionDto, paginar } from '../../../core/dtos/paginacion.dto.js';
import { ActualizarBarrioDto, BarrioRespuesta, CrearBarrioDto } from '../dtos/barrio.dto.js';
import { Barrio } from '../models/barrio.model.js';
import { BarrioRepository } from '../repositories/barrio.repository.js';

/**
 * Convierte el modelo en la respuesta de la API. cantidadRutas viene de una
 * subconsulta y PostgreSQL la puede devolver como texto, por eso Number().
 */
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
  /** Lista los barrios con búsqueda y paginación. */
  async listar(filtros: PaginacionDto) {
    const { rows, count } = await BarrioRepository.listar(filtros);
    return paginar(rows.map(aBarrioRespuesta), count, filtros);
  }

  /** Devuelve un barrio; si no existe, responde 404. */
  async obtener(id: number) {
    return aBarrioRespuesta(await this.buscar(id));
  }

  /**
   * Registra un barrio. El nombre no se puede repetir (sin importar mayúsculas)
   * y una descripción vacía se guarda como null.
   */
  async crear(datos: CrearBarrioDto) {
    await this.validarNombreLibre(datos.nombre);
    const barrio = await BarrioRepository.crear({
      nombre: datos.nombre,
      descripcion: datos.descripcion || null,
    });
    return aBarrioRespuesta(barrio);
  }

  /** Edita un barrio. Si cambia el nombre, revisa que no lo tenga otro barrio. */
  async actualizar(id: number, datos: ActualizarBarrioDto) {
    const barrio = await this.buscar(id);
    if (datos.nombre) await this.validarNombreLibre(datos.nombre, id);
    await barrio.update({
      ...datos,
      ...(datos.descripcion !== undefined ? { descripcion: datos.descripcion || null } : {}),
    });
    return aBarrioRespuesta(barrio);
  }

  /** Busca el barrio por id o lanza 404 con un mensaje en español. */
  private async buscar(id: number) {
    const barrio = await BarrioRepository.buscarPorId(id);
    if (!barrio) throw new NotFoundException(MensajesError.BARRIO_NO_ENCONTRADO);
    return barrio;
  }

  /** Lanza 409 si otro barrio ya tiene ese nombre (sin contar excluirId). */
  private async validarNombreLibre(nombre: string, excluirId?: number) {
    if (await BarrioRepository.buscarPorNombre(nombre, excluirId)) {
      throw new ConflictException(MensajesError.BARRIO_REPETIDO);
    }
  }
}
