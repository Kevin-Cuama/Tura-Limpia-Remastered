import { EstadoConductor, EstadoVehiculo } from '../core/models/api.models';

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
