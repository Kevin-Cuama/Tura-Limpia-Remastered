// Tipos que reflejan exactamente lo que responde el backend (NestJS).
// Si el backend cambia una respuesta, se cambia aquí y TypeScript avisa
// en todas las pantallas que la usan.

export interface ResultadoPaginado<T> {
  datos: T[];
  total: number;
  paginaActual: number;
  paginasRegistro: number;
  totalPaginas: number;
}

export interface FiltrosLista {
  paginaActual?: number;
  paginasRegistro?: number;
  buscar?: string;
  [filtro: string]: string | number | boolean | undefined | null;
}

// ---------- Vehículos (RF-05, RF-06) ----------
export type EstadoVehiculo = 'DISPONIBLE' | 'EN_SERVICIO' | 'MANTENIMIENTO' | 'FUERA_DE_SERVICIO';

export interface Vehiculo {
  id: number;
  placa: string;
  marca: string;
  modelo: string;
  capacidad: number;
  estadoOperativo: EstadoVehiculo;
  activo: boolean;
  creadoEn: string;
  actualizadoEn: string;
}

export type DatosVehiculo = Pick<Vehiculo, 'placa' | 'marca' | 'modelo' | 'capacidad'> & {
  estadoOperativo?: EstadoVehiculo;
};

// ---------- Conductores (RF-07, RF-08) ----------
export type EstadoConductor = 'ACTIVO' | 'INACTIVO';
export const CATEGORIAS_LICENCIA = ['A1', 'A2', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3'] as const;
export type CategoriaLicencia = (typeof CATEGORIAS_LICENCIA)[number];

export interface Conductor {
  id: number;
  nombres: string;
  apellidos: string;
  nombreCompleto: string;
  numeroDocumento: string;
  numeroLicencia: string;
  categoriaLicencia: CategoriaLicencia;
  vencimientoLicencia: string;
  licenciaVigente: boolean;
  estado: EstadoConductor;
  creadoEn: string;
  actualizadoEn: string;
}

export type DatosConductor = Pick<
  Conductor,
  'nombres' | 'apellidos' | 'numeroDocumento' | 'numeroLicencia' | 'categoriaLicencia' | 'vencimientoLicencia'
> & { estado?: EstadoConductor };

// ---------- Barrios (RF-09) ----------
export interface Barrio {
  id: number;
  nombre: string;
  descripcion: string | null;
  cantidadRutas: number;
}

export type DatosBarrio = Pick<Barrio, 'nombre' | 'descripcion'>;

// ---------- Rutas (RF-10 a RF-13) ----------
export type EstadoRuta = 'ACTIVA' | 'SUSPENDIDA';
export const TIPOS_SERVICIO = [
  'Recolección domiciliaria',
  'Barrido',
  'Recolección selectiva',
  'Recolección de escombros',
] as const;

export interface Punto {
  latitud: number;
  longitud: number;
  referencia?: string | null;
  orden?: number;
}

export interface Ruta {
  id: number;
  nombre: string;
  descripcion: string | null;
  tipoServicio: string;
  estado: EstadoRuta;
  barrios: { id: number; nombre: string }[];
  cantidadPuntos: number;
  tieneRecorrido: boolean;
  programacionesActivas: number;
  puntos?: Punto[];
  creadoEn: string;
  actualizadoEn: string;
}

export interface DatosRuta {
  nombre: string;
  descripcion: string | null;
  tipoServicio: string;
  barrios: number[];
  puntos: Punto[];
}

// ---------- Turnos (RF-14) ----------
export interface Turno {
  id: number;
  nombre: string;
  horaInicio: string;
  horaFin: string;
  duracionMinutos: number;
}

export type DatosTurno = Pick<Turno, 'nombre' | 'horaInicio' | 'horaFin'>;

// ---------- Programación (RF-15 a RF-18) ----------
export const DIAS_SEMANA = [
  'LUNES',
  'MARTES',
  'MIERCOLES',
  'JUEVES',
  'VIERNES',
  'SABADO',
  'DOMINGO',
] as const;
export type DiaSemana = (typeof DIAS_SEMANA)[number];
export type EstadoProgramacion = 'ACTIVA' | 'CANCELADA' | 'DESACTIVADA';

export interface Programacion {
  id: number;
  fecha: string;
  estado: EstadoProgramacion;
  dias: DiaSemana[];
  ruta: { id: number; nombre: string; estado: EstadoRuta; tipoServicio: string };
  vehiculo: {
    id: number;
    placa: string;
    marca: string;
    modelo: string;
    estadoOperativo: EstadoVehiculo;
    activo: boolean;
  };
  conductor: { id: number; nombreCompleto: string; numeroDocumento: string; estado: EstadoConductor };
  turno: { id: number; nombre: string; horaInicio: string; horaFin: string };
  creadoEn: string;
  actualizadoEn: string;
}

export interface DatosProgramacion {
  idRuta: number;
  idVehiculo: number;
  idConductor: number;
  idTurno: number;
  fecha: string;
  dias: DiaSemana[];
}

/** Cruce de horario que devuelve el backend con 409 (RF-18). */
export interface Conflicto {
  tipo: 'VEHICULO' | 'CONDUCTOR';
  idProgramacion: number;
  ruta: string;
  dias: DiaSemana[];
  horario: string;
  descripcion: string;
}

// ---------- Servicios del día (RF-20) ----------
export type EstadoServicio = 'PROGRAMADO' | 'EN_CURSO' | 'FINALIZADO';

export interface ServicioDelDia {
  idProgramacion: number;
  ruta: { id: number; nombre: string; tipoServicio: string };
  conductor: { id: number; nombreCompleto: string };
  vehiculo: { id: number; placa: string };
  turno: { id: number; nombre: string; horaInicio: string; horaFin: string };
  dias: DiaSemana[];
  estado: EstadoServicio;
  advertencias: string[];
}

export interface RespuestaServiciosDelDia {
  fecha: string;
  diaSemana: DiaSemana;
  total: number;
  servicios: ServicioDelDia[];
}
