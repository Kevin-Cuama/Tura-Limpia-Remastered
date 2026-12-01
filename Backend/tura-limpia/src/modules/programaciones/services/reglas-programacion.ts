/**
 * Reglas de negocio de la programación, escritas como funciones puras
 * (sin base de datos) para poder probarlas una por una.
 *
 *  - RF-17: qué impide programar un vehículo, un conductor o una ruta.
 *  - RF-18: cuándo dos programaciones se cruzan.
 *  - RF-20: si una programación tiene servicio en una fecha dada.
 */
import {
  DIAS_SEMANA,
  DiaSemana,
  diaDeLaSemana,
  horaCorta,
  horariosSeCruzan,
} from '../../../core/utils/fechas.util.js';
import type { Conflicto } from '../dtos/programacion.dto.js';

/** Orden de lunes a domingo para mostrar los días. */
const ORDEN_DIAS: DiaSemana[] = [...DIAS_SEMANA.slice(1), DIAS_SEMANA[0]];

export function ordenarDias(dias: DiaSemana[]): DiaSemana[] {
  return [...dias].sort((a, b) => ORDEN_DIAS.indexOf(a) - ORDEN_DIAS.indexOf(b));
}

const NOMBRE_DIA: Record<DiaSemana, string> = {
  LUNES: 'lunes',
  MARTES: 'martes',
  MIERCOLES: 'miércoles',
  JUEVES: 'jueves',
  VIERNES: 'viernes',
  SABADO: 'sábado',
  DOMINGO: 'domingo',
};

export function nombresDias(dias: DiaSemana[]): string {
  const nombres = ordenarDias(dias).map((d) => NOMBRE_DIA[d]);
  return nombres.length > 1
    ? `${nombres.slice(0, -1).join(', ')} y ${nombres[nombres.length - 1]}`
    : (nombres[0] ?? '');
}

export interface DatosDisponibilidad {
  vehiculo: { placa: string; activo: boolean; estadoOperativo: string };
  conductor: { nombreCompleto: string; estado: string; vencimientoLicencia: string };
  ruta: { nombre: string; estado: string; cantidadPuntos: number };
  /** Fecha contra la que se revisa la licencia del conductor. */
  fecha: string;
}

/**
 * RF-17: devuelve la lista de motivos por los que NO se puede programar.
 * Lista vacía = todo disponible.
 */
export function problemasDeDisponibilidad(d: DatosDisponibilidad): string[] {
  const problemas: string[] = [];
  const { vehiculo, conductor, ruta } = d;

  if (!vehiculo.activo) {
    problemas.push(`El vehículo ${vehiculo.placa} está desactivado.`);
  } else if (vehiculo.estadoOperativo === 'MANTENIMIENTO') {
    problemas.push(`El vehículo ${vehiculo.placa} está en mantenimiento.`);
  } else if (vehiculo.estadoOperativo === 'FUERA_DE_SERVICIO') {
    problemas.push(`El vehículo ${vehiculo.placa} está fuera de servicio.`);
  }

  if (conductor.estado !== 'ACTIVO') {
    problemas.push(`El conductor ${conductor.nombreCompleto} está inactivo.`);
  } else if (conductor.vencimientoLicencia < d.fecha) {
    problemas.push(
      `La licencia de ${conductor.nombreCompleto} está vencida (venció el ${conductor.vencimientoLicencia}).`,
    );
  }

  if (ruta.estado !== 'ACTIVA') {
    problemas.push(`La ruta ${ruta.nombre} está suspendida.`);
  }
  if (ruta.cantidadPuntos < 2) {
    problemas.push(`La ruta ${ruta.nombre} no tiene el recorrido trazado en el mapa.`);
  }
  return problemas;
}

export interface ProgramacionParaCruce {
  id?: number;
  idVehiculo: number;
  idConductor: number;
  dias: DiaSemana[];
  turno: { horaInicio: string; horaFin: string };
  ruta?: { nombre: string };
  vehiculo?: { placa: string };
  conductor?: { nombreCompleto: string };
}

/**
 * RF-18: compara la programación nueva con las activas que ya existen.
 *
 * Las programaciones se repiten cada semana desde su fecha de inicio y no
 * tienen fecha de fin, así que dos programaciones chocan si comparten el
 * vehículo o el conductor, tienen al menos un día de la semana en común y
 * sus turnos se cruzan en la hora.
 */
export function buscarConflictos(
  nueva: ProgramacionParaCruce,
  existentes: ProgramacionParaCruce[],
): Conflicto[] {
  const conflictos: Conflicto[] = [];

  for (const otra of existentes) {
    if (nueva.id !== undefined && otra.id === nueva.id) continue;

    const diasComunes = nueva.dias.filter((d) => otra.dias.includes(d));
    if (diasComunes.length === 0 || !horariosSeCruzan(nueva.turno, otra.turno)) continue;

    const dias = ordenarDias(diasComunes);
    const horario = `${horaCorta(otra.turno.horaInicio)} – ${horaCorta(otra.turno.horaFin)}`;
    const ruta = otra.ruta?.nombre ?? `programación ${otra.id}`;
    const base = { idProgramacion: otra.id ?? 0, ruta, dias, horario };

    if (otra.idVehiculo === nueva.idVehiculo) {
      conflictos.push({
        ...base,
        tipo: 'VEHICULO',
        descripcion: `El vehículo${otra.vehiculo ? ` ${otra.vehiculo.placa}` : ''} ya está asignado a ${ruta} los ${nombresDias(dias)} de ${horario}.`,
      });
    }
    if (otra.idConductor === nueva.idConductor) {
      conflictos.push({
        ...base,
        tipo: 'CONDUCTOR',
        descripcion: `${otra.conductor?.nombreCompleto ?? 'El conductor'} ya está asignado a ${ruta} los ${nombresDias(dias)} de ${horario}.`,
      });
    }
  }
  return conflictos;
}

/** RF-20: la programación presta servicio en `fecha` si ya empezó y ese día de la semana está incluido. */
export function ocurreEnFecha(prog: { fecha: string; dias: DiaSemana[] }, fecha: string): boolean {
  return fecha >= prog.fecha && prog.dias.includes(diaDeLaSemana(fecha));
}

export type EstadoServicio = 'PROGRAMADO' | 'EN_CURSO' | 'FINALIZADO';

/** Estado del servicio de ese día, según la hora actual en Colombia. */
export function estadoDelServicio(
  fecha: string,
  turno: { horaInicio: string; horaFin: string },
  hoy: string,
  horaActual: string,
): EstadoServicio {
  if (fecha < hoy) return 'FINALIZADO';
  if (fecha > hoy) return 'PROGRAMADO';
  if (horaActual < horaCorta(turno.horaInicio)) return 'PROGRAMADO';
  if (horaActual < horaCorta(turno.horaFin)) return 'EN_CURSO';
  return 'FINALIZADO';
}
