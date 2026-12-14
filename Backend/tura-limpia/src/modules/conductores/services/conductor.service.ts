import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { paginar } from '../../../core/dtos/paginacion.dto.js';
import { hoyEnColombia } from '../../../core/utils/fechas.util.js';
import {
  ActualizarConductorDto,
  ConductorRespuesta,
  CrearConductorDto,
  ListarConductoresDto,
} from '../dtos/conductor.dto.js';
import { Conductor } from '../models/conductor.model.js';
import { ConductorRepository } from '../repositories/conductor.repository.js';

/**
 * Convierte el modelo en la respuesta de la API. Agrega el nombre completo y
 * licenciaVigente: true si la licencia vence hoy o después (hora de Colombia).
 */
export function aConductorRespuesta(c: Conductor): ConductorRespuesta {
  return {
    id: c.id,
    nombres: c.nombres,
    apellidos: c.apellidos,
    nombreCompleto: `${c.nombres} ${c.apellidos}`,
    numeroDocumento: c.numeroDocumento,
    numeroLicencia: c.numeroLicencia,
    categoriaLicencia: c.categoriaLicencia,
    vencimientoLicencia: c.vencimientoLicencia,
    licenciaVigente: c.vencimientoLicencia >= hoyEnColombia(),
    estado: c.estado,
    creadoEn: c.createdAt,
    actualizadoEn: c.updatedAt,
  };
}

/** Gestión de conductores (RF-07) con su licencia y estado (RF-08). */
@Injectable()
export class ConductorService {
  /** Lista los conductores con los filtros y la paginación pedidos. */
  async listar(filtros: ListarConductoresDto) {
    const { rows, count } = await ConductorRepository.listar(filtros);
    return paginar(rows.map(aConductorRespuesta), count, filtros);
  }

  /** Devuelve un conductor; si no existe, responde 404. */
  async obtener(id: number) {
    return aConductorRespuesta(await this.buscar(id));
  }

  /**
   * Registra un conductor. El documento y la licencia no se pueden repetir; si
   * no se indica el estado, queda activo.
   */
  async crear(datos: CrearConductorDto) {
    await this.validarUnicos(datos);
    const conductor = await ConductorRepository.crear({ ...datos, estado: datos.estado ?? 'ACTIVO' });
    return aConductorRespuesta(conductor);
  }

  /**
   * Edita un conductor. Vuelve a revisar que el documento y la licencia no los
   * tenga otro conductor (sin contar este mismo).
   */
  async actualizar(id: number, datos: ActualizarConductorDto) {
    const conductor = await this.buscar(id);
    await this.validarUnicos(datos, id);
    await conductor.update(datos);
    return aConductorRespuesta(conductor);
  }

  /**
   * Desactiva el conductor: no se borra (para conservar el historial) y ya no
   * se puede programar.
   */
  async desactivar(id: number) {
    const conductor = await this.buscar(id);
    await conductor.update({ estado: 'INACTIVO' });
    return aConductorRespuesta(conductor);
  }

  /** Vuelve a dejar activo al conductor. */
  async activar(id: number) {
    const conductor = await this.buscar(id);
    await conductor.update({ estado: 'ACTIVO' });
    return aConductorRespuesta(conductor);
  }

  /** Busca el conductor por id o lanza 404 con un mensaje en español. */
  private async buscar(id: number) {
    const conductor = await ConductorRepository.buscarPorId(id);
    if (!conductor) throw new NotFoundException(MensajesError.CONDUCTOR_NO_ENCONTRADO);
    return conductor;
  }

  /** RF-07: documento y licencia no se repiten entre conductores. */
  private async validarUnicos(
    datos: { numeroDocumento?: string; numeroLicencia?: string },
    excluirId?: number,
  ) {
    if (
      datos.numeroDocumento &&
      (await ConductorRepository.buscarPorCampo('numeroDocumento', datos.numeroDocumento, excluirId))
    ) {
      throw new ConflictException(MensajesError.DOCUMENTO_REPETIDO);
    }
    if (
      datos.numeroLicencia &&
      (await ConductorRepository.buscarPorCampo('numeroLicencia', datos.numeroLicencia, excluirId))
    ) {
      throw new ConflictException(MensajesError.LICENCIA_REPETIDA);
    }
  }
}
