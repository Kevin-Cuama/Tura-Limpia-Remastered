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
