import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { aMinutos, horaCorta } from '../../../core/utils/fechas.util.js';
import { ActualizarTurnoDto, CrearTurnoDto, TurnoRespuesta } from '../dtos/turno.dto.js';
import { Turno } from '../models/turno.model.js';
import { TurnoRepository } from '../repositories/turno.repository.js';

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
  async listar() {
    return (await TurnoRepository.listar()).map(aTurnoRespuesta);
  }

  async obtener(id: number) {
    return aTurnoRespuesta(await this.buscar(id));
  }

  async crear(datos: CrearTurnoDto) {
    validarHorario(datos.horaInicio, datos.horaFin);
    await this.validarNombreLibre(datos.nombre);
    return aTurnoRespuesta(await TurnoRepository.crear({ ...datos }));
  }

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

  private async buscar(id: number) {
    const turno = await TurnoRepository.buscarPorId(id);
    if (!turno) throw new NotFoundException(MensajesError.TURNO_NO_ENCONTRADO);
    return turno;
  }

  private async validarNombreLibre(nombre: string, excluirId?: number) {
    if (await TurnoRepository.buscarPorNombre(nombre, excluirId)) {
      throw new ConflictException(MensajesError.TURNO_REPETIDO);
    }
  }
}

export function validarHorario(horaInicio: string, horaFin: string) {
  if (aMinutos(horaFin) <= aMinutos(horaInicio)) {
    throw new BadRequestException(MensajesError.HORARIO_INVALIDO);
  }
}
