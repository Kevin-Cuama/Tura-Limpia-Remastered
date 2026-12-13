import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { aMinutos, horaCorta } from '../../../core/utils/fechas.util.js';
import { ActualizarTurnoDto, CrearTurnoDto, TurnoRespuesta } from '../dtos/turno.dto.js';
import { Turno } from '../models/turno.model.js';
import { TurnoRepository } from '../repositories/turno.repository.js';

/**
 * Convierte el modelo en la respuesta de la API: horas en formato HH:MM (sin
 * segundos) y la duración del turno en minutos.
 */
export function aTurnoRespuesta(t: Turno): TurnoRespuesta {
  const horaInicio = horaCorta(t.horaInicio);
  const horaFin = horaCorta(t.horaFin);
  return {
    id: t.id,
    nombre: t.nombre,
    horaInicio,
    horaFin,
    duracionMinutos: aMinutos(horaFin) - aMinutos(horaInicio),
  };
}

/** RF-14: turnos de trabajo; la hora de fin debe ser posterior a la de inicio. */
@Injectable()
export class TurnoService {
  /** Lista todos los turnos. */
  async listar() {
    return (await TurnoRepository.listar()).map(aTurnoRespuesta);
  }

  /** Devuelve un turno; si no existe, responde 404. */
  async obtener(id: number) {
    return aTurnoRespuesta(await this.buscar(id));
  }

  /**
   * Crea un turno. Primero valida el horario (fin después del inicio) y que el
   * nombre no exista, sin importar mayúsculas.
   */
  async crear(datos: CrearTurnoDto) {
    validarHorario(datos.horaInicio, datos.horaFin);
    await this.validarNombreLibre(datos.nombre);
    return aTurnoRespuesta(await TurnoRepository.crear({ ...datos }));
  }

  /**
   * Edita un turno. Recarga el registro al final para devolver las horas tal
   * como quedaron guardadas en la base de datos.
   */
  async actualizar(id: number, datos: ActualizarTurnoDto) {
    const turno = await this.buscar(id);
    // Se valida con los valores finales: los que llegan y los que ya tenía.
    validarHorario(
      datos.horaInicio ?? horaCorta(turno.horaInicio),
      datos.horaFin ?? horaCorta(turno.horaFin),
    );
    if (datos.nombre) await this.validarNombreLibre(datos.nombre, id);
    await turno.update(datos);
    await turno.reload();
    return aTurnoRespuesta(turno);
  }

  /** Busca el turno por id o lanza 404 con un mensaje en español. */
  private async buscar(id: number) {
    const turno = await TurnoRepository.buscarPorId(id);
    if (!turno) throw new NotFoundException(MensajesError.TURNO_NO_ENCONTRADO);
    return turno;
  }

  /** Lanza 409 si otro turno ya tiene ese nombre (sin contar excluirId). */
  private async validarNombreLibre(nombre: string, excluirId?: number) {
    if (await TurnoRepository.buscarPorNombre(nombre, excluirId)) {
      throw new ConflictException(MensajesError.TURNO_REPETIDO);
    }
  }
}

/**
 * Lanza 400 si la hora de fin no es posterior a la de inicio. Por eso un turno
 * no puede cruzar la medianoche (22:00 a 06:00): se usan dos turnos.
 */
export function validarHorario(horaInicio: string, horaFin: string) {
  if (aMinutos(horaFin) <= aMinutos(horaInicio)) {
    throw new BadRequestException(MensajesError.HORARIO_INVALIDO);
  }
}
