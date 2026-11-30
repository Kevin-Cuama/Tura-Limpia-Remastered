import {
  BadRequestException,
  ConflictException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { MensajesError } from '../../../core/constants/mensajes-error.js';
import { paginar } from '../../../core/dtos/paginacion.dto.js';
import { DiaSemana, horaCorta, hoyEnColombia } from '../../../core/utils/fechas.util.js';
import { ConductorRepository } from '../../conductores/repositories/conductor.repository.js';
import { RutaRepository } from '../../rutas/repositories/ruta.repository.js';
import { TurnoRepository } from '../../turnos/repositories/turno.repository.js';
import { VehiculoRepository } from '../../vehiculos/repositories/vehiculo.repository.js';
import {
  ActualizarProgramacionDto,
  CrearProgramacionDto,
  ListarProgramacionesDto,
  ProgramacionRespuesta,
} from '../dtos/programacion.dto.js';
import { Programacion } from '../models/programacion.model.js';
import { ProgramacionRepository } from '../repositories/programacion.repository.js';
import {
  buscarConflictos,
  ordenarDias,
  problemasDeDisponibilidad,
  type ProgramacionParaCruce,
} from './reglas-programacion.js';

export function nombreCompleto(c: { nombres: string; apellidos: string }) {
  return `${c.nombres} ${c.apellidos}`;
}

export function diasDe(p: Programacion): DiaSemana[] {
  return ordenarDias((p.dias ?? []).map((d) => d.diaSemana));
}

export function aProgramacionRespuesta(p: Programacion): ProgramacionRespuesta {
  return {
    id: p.id,
    fecha: p.fecha,
    estado: p.estado,
    dias: diasDe(p),
    ruta: {
      id: p.ruta.id,
      nombre: p.ruta.nombre,
      estado: p.ruta.estado,
      tipoServicio: p.ruta.tipoServicio,
    },
    vehiculo: {
      id: p.vehiculo.id,
      placa: p.vehiculo.placa,
      marca: p.vehiculo.marca,
      modelo: p.vehiculo.modelo,
      estadoOperativo: p.vehiculo.estadoOperativo,
      activo: p.vehiculo.activo,
    },
    conductor: {
      id: p.conductor.id,
      nombreCompleto: nombreCompleto(p.conductor),
      numeroDocumento: p.conductor.numeroDocumento,
      estado: p.conductor.estado,
    },
    turno: {
      id: p.turno.id,
      nombre: p.turno.nombre,
      horaInicio: horaCorta(p.turno.horaInicio),
      horaFin: horaCorta(p.turno.horaFin),
    },
    creadoEn: p.createdAt,
    actualizadoEn: p.updatedAt,
  };
}

/** Convierte una programación guardada al formato que usan las reglas de cruce. */
function paraCruce(p: Programacion): ProgramacionParaCruce {
  return {
    id: p.id,
    idVehiculo: p.idVehiculo,
    idConductor: p.idConductor,
    dias: diasDe(p),
    turno: p.turno,
    ruta: p.ruta,
    vehiculo: p.vehiculo,
    conductor: { nombreCompleto: nombreCompleto(p.conductor) },
  };
}

type DatosCompletos = Required<CrearProgramacionDto>;

/**
 * Programación del servicio (RF-15, RF-16), con validación de disponibilidad
 * (RF-17) y advertencia de conflictos (RF-18) cada vez que se guarda.
 */
@Injectable()
export class ProgramacionService {
  async listar(filtros: ListarProgramacionesDto) {
    const { rows, count } = await ProgramacionRepository.listar(filtros);
    return paginar(rows.map(aProgramacionRespuesta), count, filtros);
  }

  async obtener(id: number) {
    return aProgramacionRespuesta(await this.buscar(id));
  }

  async crear(datos: CrearProgramacionDto) {
    validarFechaNoPasada(datos.fecha);
    await this.validar(datos);

    const id = await ProgramacionRepository.transaccion(async (t) => {
      const { dias, ...campos } = datos;
      const nueva = await ProgramacionRepository.crear({ ...campos, estado: 'ACTIVA' }, t);
      await ProgramacionRepository.reemplazarDias(nueva.id, dias, t);
      return nueva.id;
    });
    return this.obtener(id);
  }

  /** RF-16: al editar se vuelven a aplicar todas las validaciones. */
  async actualizar(id: number, cambios: ActualizarProgramacionDto) {
    const actual = await this.buscar(id);
    validarNoCancelada(actual);

    if (cambios.fecha && cambios.fecha !== actual.fecha) validarFechaNoPasada(cambios.fecha);

    const datos: DatosCompletos = {
      idRuta: cambios.idRuta ?? actual.idRuta,
      idVehiculo: cambios.idVehiculo ?? actual.idVehiculo,
      idConductor: cambios.idConductor ?? actual.idConductor,
      idTurno: cambios.idTurno ?? actual.idTurno,
      fecha: cambios.fecha ?? actual.fecha,
      dias: cambios.dias ?? diasDe(actual),
    };
    // Los cruces solo importan si la programación va a quedar activa.
    await this.validar(datos, id, actual.estado === 'ACTIVA');

    await ProgramacionRepository.transaccion(async (t) => {
      const { dias, ...campos } = datos;
      await actual.update(campos, { transaction: t });
      if (cambios.dias) await ProgramacionRepository.reemplazarDias(id, dias, t);
    });
    return this.obtener(id);
  }

  async desactivar(id: number) {
    const programacion = await this.buscar(id);
    validarNoCancelada(programacion);
    await programacion.update({ estado: 'DESACTIVADA' });
    return this.obtener(id);
  }

  /** Reactivar es como programar de nuevo: se revisa disponibilidad y cruces. */
  async activar(id: number) {
    const programacion = await this.buscar(id);
    validarNoCancelada(programacion);
    if (programacion.estado !== 'ACTIVA') {
      await this.validar(
        {
          idRuta: programacion.idRuta,
          idVehiculo: programacion.idVehiculo,
          idConductor: programacion.idConductor,
          idTurno: programacion.idTurno,
          fecha: programacion.fecha,
          dias: diasDe(programacion),
        },
        id,
      );
      await programacion.update({ estado: 'ACTIVA' });
    }
    return this.obtener(id);
  }

  /** Cancelar es definitivo: la programación queda en el historial. */
  async cancelar(id: number) {
    const programacion = await this.buscar(id);
    if (programacion.estado === 'CANCELADA') {
      throw new ConflictException(MensajesError.PROGRAMACION_YA_CANCELADA);
    }
    await programacion.update({ estado: 'CANCELADA' });
    return this.obtener(id);
  }

  private async buscar(id: number) {
    const programacion = await ProgramacionRepository.buscarPorId(id);
    if (!programacion) throw new NotFoundException(MensajesError.PROGRAMACION_NO_ENCONTRADA);
    return programacion;
  }

  /**
   * Validaciones comunes de crear, editar y activar:
   *  1. Los registros existen (404).
   *  2. RF-17: vehículo, conductor y ruta disponibles (400 con la lista de motivos).
   *  3. RF-18: sin cruces con otras programaciones activas (409 con `conflictos`).
   */
  private async validar(datos: DatosCompletos, idActual?: number, revisarCruces = true) {
    if (new Set(datos.dias).size !== datos.dias.length) {
      throw new BadRequestException(MensajesError.DIAS_DUPLICADOS);
    }

    const [ruta, vehiculo, conductor, turno] = await Promise.all([
      RutaRepository.buscarPorId(datos.idRuta),
      VehiculoRepository.buscarPorId(datos.idVehiculo),
      ConductorRepository.buscarPorId(datos.idConductor),
      TurnoRepository.buscarPorId(datos.idTurno),
    ]);
    if (!ruta) throw new NotFoundException(MensajesError.RUTA_NO_ENCONTRADA);
    if (!vehiculo) throw new NotFoundException(MensajesError.VEHICULO_NO_ENCONTRADO);
    if (!conductor) throw new NotFoundException(MensajesError.CONDUCTOR_NO_ENCONTRADO);
    if (!turno) throw new NotFoundException(MensajesError.TURNO_NO_ENCONTRADO);

    const problemas = problemasDeDisponibilidad({
      vehiculo,
      conductor: { ...conductor.get(), nombreCompleto: nombreCompleto(conductor) },
      ruta: { nombre: ruta.nombre, estado: ruta.estado, cantidadPuntos: Number(ruta.get('cantidadPuntos')) },
      fecha: datos.fecha,
    });
    if (problemas.length > 0) {
      throw new BadRequestException({
        statusCode: HttpStatus.BAD_REQUEST,
        error: 'Bad Request',
        message: problemas,
      });
    }

    if (!revisarCruces) return;
    const existentes = await ProgramacionRepository.activasDeRecursos(
      datos.idVehiculo,
      datos.idConductor,
    );
    const conflictos = buscarConflictos(
      {
        id: idActual,
        idVehiculo: datos.idVehiculo,
        idConductor: datos.idConductor,
        dias: datos.dias,
        turno,
      },
      existentes.map(paraCruce),
    );
    if (conflictos.length > 0) {
      throw new ConflictException({
        statusCode: HttpStatus.CONFLICT,
        error: 'Conflict',
        message: MensajesError.CONFLICTOS_ASIGNACION,
        conflictos,
      });
    }
  }
}

function validarFechaNoPasada(fecha: string) {
  if (fecha < hoyEnColombia()) throw new BadRequestException(MensajesError.FECHA_PASADA);
}

function validarNoCancelada(p: Programacion) {
  if (p.estado === 'CANCELADA') throw new ConflictException(MensajesError.PROGRAMACION_CANCELADA);
}
