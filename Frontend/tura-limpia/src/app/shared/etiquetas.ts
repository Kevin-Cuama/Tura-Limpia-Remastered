import {
  DiaSemana,
  EstadoConductor,
  EstadoProgramacion,
  EstadoRuta,
  EstadoServicio,
  EstadoVehiculo,
} from '../core/models/api.models';

/** Tono del chip de estado (.estado--bien, --alerta…). */
export type Tono = 'bien' | 'transito' | 'alerta' | 'critico' | 'neutro';

export interface Etiqueta {
  texto: string;
  tono: Tono;
}

export const ESTADO_VEHICULO: Record<EstadoVehiculo, Etiqueta> = {
  DISPONIBLE: { texto: 'Disponible', tono: 'bien' },
  EN_SERVICIO: { texto: 'En servicio', tono: 'transito' },
  MANTENIMIENTO: { texto: 'Mantenimiento', tono: 'alerta' },
  FUERA_DE_SERVICIO: { texto: 'Fuera de servicio', tono: 'critico' },
};

export const ESTADO_CONDUCTOR: Record<EstadoConductor, Etiqueta> = {
  ACTIVO: { texto: 'Activo', tono: 'bien' },
  INACTIVO: { texto: 'Inactivo', tono: 'neutro' },
};

export const ESTADO_RUTA: Record<EstadoRuta, Etiqueta> = {
  ACTIVA: { texto: 'Activa', tono: 'bien' },
  SUSPENDIDA: { texto: 'Suspendida', tono: 'alerta' },
};

export const ESTADO_PROGRAMACION: Record<EstadoProgramacion, Etiqueta> = {
  ACTIVA: { texto: 'Activa', tono: 'bien' },
  DESACTIVADA: { texto: 'Desactivada', tono: 'neutro' },
  CANCELADA: { texto: 'Cancelada', tono: 'critico' },
};

export const ESTADO_SERVICIO: Record<EstadoServicio, Etiqueta> = {
  PROGRAMADO: { texto: 'Programado', tono: 'neutro' },
  EN_CURSO: { texto: 'En curso', tono: 'transito' },
  FINALIZADO: { texto: 'Finalizado', tono: 'bien' },
};

export const DIA_CORTO: Record<DiaSemana, string> = {
  LUNES: 'Lun',
  MARTES: 'Mar',
  MIERCOLES: 'Mié',
  JUEVES: 'Jue',
  VIERNES: 'Vie',
  SABADO: 'Sáb',
  DOMINGO: 'Dom',
};

export const DIA_LARGO: Record<DiaSemana, string> = {
  LUNES: 'Lunes',
  MARTES: 'Martes',
  MIERCOLES: 'Miércoles',
  JUEVES: 'Jueves',
  VIERNES: 'Viernes',
  SABADO: 'Sábado',
  DOMINGO: 'Domingo',
};

export function diasCortos(dias: DiaSemana[]): string {
  return dias.map((d) => DIA_CORTO[d]).join(', ');
}

/** Fecha de hoy en Colombia (AAAA-MM-DD), igual que el backend. */
export function hoyEnColombia(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Bogota',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}
